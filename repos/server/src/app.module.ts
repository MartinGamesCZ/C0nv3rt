import { Module } from '@nestjs/common';
import { ConverterModule } from './routes/converter.module';

@Module({
  imports: [ConverterModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
