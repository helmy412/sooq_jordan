import { BadRequestException, Body, Controller, Get, Header, Module, NotFoundException, Param, ParseUUIDPipe, Post, Query } from '@nestjs/common';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { PrismaService } from '../common/prisma/prisma.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';

class MessageContent {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  content: string;
}

const member = { select: { id: true, fullName: true } } as const;
const summary = {
  ad: { select: { id: true, title: true } },
  buyer: member,
  seller: member,
} as const;
const noCache = () => Header('Cache-Control', 'private, no-store');

@Controller('chat')
export class ChatController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('conversations')
  @noCache()
  async inbox(@CurrentUser() user: { sub: string }, @Query('review') review?: string) {
    const canReview = this.isOwner(user.sub);
    if (review === '1' && !canReview) throw new NotFoundException();
    const conversations = await this.prisma.conversation.findMany({
      where: review === '1' ? {} : this.participant(user.sub),
      orderBy: { lastMessageAt: 'desc' },
      include: summary,
    });
    return { conversations, canReview };
  }

  @Get('ads/:adId')
  @noCache()
  async forAd(@Param('adId', ParseUUIDPipe) adId: string, @CurrentUser() user: { sub: string }) {
    const ad = await this.getAd(adId, user.sub);
    const conversation = await this.prisma.conversation.findUnique({
      where: { adId_buyerId_sellerId: { adId, buyerId: user.sub, sellerId: ad.userId } },
      include: summary,
    });
    return { ad, conversation };
  }

  @Post('ads/:adId/messages')
  @noCache()
  async start(@Param('adId', ParseUUIDPipe) adId: string, @CurrentUser() user: { sub: string }, @Body() body: MessageContent) {
    return this.prisma.$transaction(async (tx) => {
      const ad = await this.getAd(adId, user.sub, tx);
      const key = { adId, buyerId: user.sub, sellerId: ad.userId };
      const { id } = await tx.conversation.upsert({
        where: { adId_buyerId_sellerId: key },
        create: key,
        update: { lastMessageAt: new Date() },
        select: { id: true },
      });
      const message = await tx.message.create({
        data: { conversationId: id, senderId: user.sub, content: body.content },
      });
      const conversation = await tx.conversation.findUniqueOrThrow({ where: { id }, include: summary });
      return { conversation, message };
    });
  }

  @Get('conversations/:id/messages')
  @noCache()
  async messages(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: { sub: string }) {
    const conversation = await this.prisma.conversation.findFirst({
      where: { id, ...(this.isOwner(user.sub) ? {} : this.participant(user.sub)) },
      include: summary,
    });
    if (!conversation) throw new NotFoundException('المحادثة غير موجودة');
    const messages = await this.prisma.message.findMany({
      where: { conversationId: id, senderId: { in: [conversation.buyerId, conversation.sellerId] } },
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    });
    return { conversation, messages };
  }

  @Post('conversations/:id/messages')
  @noCache()
  async reply(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: { sub: string }, @Body() body: MessageContent) {
    return this.prisma.$transaction(async (tx) => {
      const result = await tx.conversation.updateMany({
        where: { id, ...this.participant(user.sub) },
        data: { lastMessageAt: new Date() },
      });
      if (!result.count) throw new NotFoundException('المحادثة غير موجودة');
      return tx.message.create({
        data: { conversationId: id, senderId: user.sub, content: body.content },
      });
    });
  }

  private participant(userId: string) {
    return { OR: [{ buyerId: userId }, { sellerId: userId }] };
  }

  private isOwner(userId: string) {
    return Boolean(process.env.CHAT_OWNER_USER_ID) && userId === process.env.CHAT_OWNER_USER_ID;
  }

  private async getAd(id: string, buyerId: string, db: Pick<PrismaService, 'ad'> = this.prisma) {
    const ad = await db.ad.findFirst({ where: { id, status: 'ACTIVE' }, select: { id: true, title: true, userId: true } });
    if (!ad) throw new NotFoundException('الإعلان غير متاح');
    if (ad.userId === buyerId) throw new BadRequestException('يمكنك الرد على المشترين من صفحة رسائلي');
    return ad;
  }
}

@Module({ controllers: [ChatController] })
export class ChatModule {}
