import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class ConvertMediaDto {
  @ApiProperty({
    description: "Convert media file",
    type: "string",
    format: "binary",
  })
  file: any;

  @IsString()
  from: string;

  @IsString()
  to: string;
}