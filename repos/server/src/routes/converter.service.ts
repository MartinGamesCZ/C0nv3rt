import { ConvertMediaDto } from '@/dto/convert/media.dto';
import { Injectable, InternalServerErrorException, StreamableFile } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ConverterService {
  async convertMedia(file: Express.Multer.File, body: ConvertMediaDto) {
    const fdata = new FormData();

    fdata.append("file", new Blob([file.buffer as BlobPart], { type: file.mimetype }), file.originalname);
    fdata.append("from", body.from);
    fdata.append("to", body.to);

    const res = await axios.post("http://media_convertor:8080/ffmpeg", fdata, {
      responseType: "stream"
    }).catch((e) => ({
      error: e?.response?.data
    }))

    if ("error" in res) throw new InternalServerErrorException(res.error);

    return new StreamableFile(res.data);
  }
}