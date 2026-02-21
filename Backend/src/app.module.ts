import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { KategoriaModule } from './kategoria/kategoria.module';
import { AruModule } from './aru/aru.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), KategoriaModule, AruModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
