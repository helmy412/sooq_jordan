import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PrismaService } from '../common/prisma/prisma.service';

@ApiTags('Chat (Real-Time Buyer/Seller Messaging)')
@Controller('chat')
export class ChatController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('conversations/:userId')
  @ApiOperation({ summary: 'List all buyer/seller conversations for a user' })
  async getUserConversations(@Param('userId', new ParseUUIDPipe()) userId: string) {
    return this.prisma.conversation.findMany({
      where: {
        OR: [{ buyerId: userId }, { sellerId: userId }],
      },
      orderBy: { lastMessageAt: 'desc' },
      include: {
        ad: {
          select: { id: true, title: true, priceJod: true, referenceNumber: true },
        },
        buyer: {
          select: { id: true, fullName: true, phone: true },
        },
        seller: {
          select: { id: true, fullName: true, phone: true },
        },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  @Get('conversations/:conversationId/messages')
  @ApiOperation({ summary: 'Fetch message history for a specific conversation' })
  async getConversationMessages(
    @Param('conversationId', new ParseUUIDPipe()) conversationId: string,
  ) {
    return this.prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, fullName: true },
        },
      },
    });
  }

  @Post('messages')
  @ApiOperation({ summary: 'Send a message in a buyer-seller conversation' })
  async sendMessage(
    @Body()
    body: {
      adId: string;
      buyerId: string;
      sellerId: string;
      senderId: string;
      content: string;
    },
  ) {
    const conversation = await this.prisma.conversation.upsert({
      where: {
        adId_buyerId_sellerId: {
          adId: body.adId,
          buyerId: body.buyerId,
          sellerId: body.sellerId,
        },
      },
      update: { lastMessageAt: new Date() },
      create: {
        adId: body.adId,
        buyerId: body.buyerId,
        sellerId: body.sellerId,
      },
    });

    return this.prisma.message.create({
      data: {
        conversationId: conversation.id,
        senderId: body.senderId,
        content: body.content,
      },
    });
  }
}

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: '/chat',
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly prisma: PrismaService) {}

  @SubscribeMessage('joinConversation')
  handleJoinRoom(
    @MessageBody() data: { conversationId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`conversation:${data.conversationId}`);
    return { event: 'joinedConversation', conversationId: data.conversationId };
  }

  @SubscribeMessage('sendMessage')
  async handleRealtimeMessage(
    @MessageBody()
    data: {
      conversationId: string;
      senderId: string;
      content: string;
    },
  ) {
    const savedMessage = await this.prisma.message.create({
      data: {
        conversationId: data.conversationId,
        senderId: data.senderId,
        content: data.content,
      },
      include: {
        sender: { select: { id: true, fullName: true } },
      },
    });

    await this.prisma.conversation.update({
      where: { id: data.conversationId },
      data: { lastMessageAt: new Date() },
    });

    this.server
      .to(`conversation:${data.conversationId}`)
      .emit('newMessage', savedMessage);

    return savedMessage;
  }
}

import { Module } from '@nestjs/common';

@Module({
  controllers: [ChatController],
  providers: [ChatGateway],
})
export class ChatModule {}
