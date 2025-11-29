import { Module } from '@nestjs/common';
import { AppController } from './api/http/controllers/app.controller';
import { AppService } from './domain/services/app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
