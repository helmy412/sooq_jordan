import { BadRequestException, Controller, Module, Post, ServiceUnavailableException, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';

function imageFormat(data: Buffer) {
  if (data.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return 'jpeg';
  if (data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (data.toString('ascii', 4, 8) === 'ftyp' && ['avif', 'avis'].includes(data.toString('ascii', 8, 12))) return 'avif';
  throw new BadRequestException('يُسمح فقط بصور JPG و PNG و WEBP و AVIF');
}

@Controller('uploads')
class UploadsController {
  @Post('images')
  @UseInterceptors(FilesInterceptor('images', 10, { limits: { fileSize: 5 * 1024 * 1024 } }))
  async uploadImages(@UploadedFiles() files: Array<{ buffer: Buffer }>) {
    if (!files?.length) throw new BadRequestException('أضف صورة واحدة على الأقل');
    const formats = files.map(({ buffer }) => imageFormat(buffer));
    const { S3_ENDPOINT, S3_REGION, S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY } = process.env;
    const publicUrl = process.env.S3_PUBLIC_URL?.replace(/\/$/, '');
    if (!S3_REGION || !S3_BUCKET || !S3_ACCESS_KEY_ID || !S3_SECRET_ACCESS_KEY || !publicUrl) {
      throw new ServiceUnavailableException('خدمة تخزين الصور غير مهيأة حاليًا');
    }
    const storage = new S3Client({
      endpoint: S3_ENDPOINT || undefined,
      region: S3_REGION,
      forcePathStyle: Boolean(S3_ENDPOINT),
      credentials: { accessKeyId: S3_ACCESS_KEY_ID, secretAccessKey: S3_SECRET_ACCESS_KEY },
    });
    try {
      const uploaded = [];
      for (const [index, { buffer }] of files.entries()) {
        const format = formats[index];
        const s3Key = `ads/${randomUUID()}.${format}`;
        await storage.send(new PutObjectCommand({
          Bucket: S3_BUCKET, Key: s3Key, Body: buffer, ContentType: `image/${format}`,
        }));
        uploaded.push({ s3Key, imageUrl: `${publicUrl}/${s3Key}` });
      }
      return { uploaded, count: uploaded.length };
    } catch {
      throw new ServiceUnavailableException('تعذّر حفظ الصور. حاول مرة أخرى بعد قليل.');
    } finally {
      storage.destroy();
    }
  }
}

@Module({ controllers: [UploadsController] })
export class UploadsModule {}
