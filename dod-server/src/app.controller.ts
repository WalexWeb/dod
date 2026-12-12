import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('content')
  getContent() {
    return this.appService.getContent();
  }

  @Put('content')
  updateContent(@Body() content: any) {
    return this.appService.updateContent(content);
  }

  @Get('registrations')
  getRegistrations() {
    return this.appService.getRegistrations();
  }

  @Delete('registrations')
  clearRegistrations() {
    return this.appService.clearRegistrations();
  }

  @Post('registrations')
  createRegistration(@Body() registration: any) {
    return this.appService.createRegistration(registration);
  }

  @Post('admin/login')
  login(@Body() body: { password?: string }) {
    return this.appService.login(body.password);
  }

  @Post('photos/upload')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: (_req, _file, callback) => {
          const directory = join(process.cwd(), 'uploads');
          if (!existsSync(directory)) mkdirSync(directory, { recursive: true });
          callback(null, directory);
        },
        filename: (_req, file, callback) => {
          callback(
            null,
            `${randomUUID()}${extname(file.originalname).toLowerCase()}`,
          );
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (_req, file, callback) => {
        callback(null, file.mimetype.startsWith('image/'));
      },
    }),
  )
  uploadPhoto(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new Error('Файл изображения не получен.');
    return { src: `/uploads/${file.filename}` };
  }
}
