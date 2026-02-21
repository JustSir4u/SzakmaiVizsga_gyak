import { Module } from '@nestjs/common';
import { AruService } from './aru.service';
import { AruController } from './aru.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [AruController],
  providers: [AruService, PrismaService],
})
export class AruModule {}
