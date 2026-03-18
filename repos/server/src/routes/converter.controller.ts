import { Body, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ConverterService } from './converter.service'
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiProperty } from '@nestjs/swagger';
import { ConvertMediaDto } from '@/dto/convert/media.dto';

@Controller({
  version: "1",
  path: '/converter'
})
export class ConverterController {
  constructor(private readonly converterService: ConverterService) {}
  
  @Post("/media")
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileInterceptor("file"))
  async media(@Body() body: ConvertMediaDto, @UploadedFile() file: Express.Multer.File) {
    return this.converterService.convertMedia(file, body);
  }
}