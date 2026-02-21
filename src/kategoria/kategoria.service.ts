import { Injectable } from '@nestjs/common';
import { CreateKategoriaDto } from './dto/create-kategoria.dto';
import { UpdateKategoriaDto } from './dto/update-kategoria.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class KategoriaService {
  constructor(private readonly prisma: PrismaService) {}

  create(createKategoriaDto: CreateKategoriaDto) {
    return 'This action adds a new kategoria';
  }

  findAll() {
    return this.prisma.kategoria.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} kategoria`;
  }

  update(id: number, updateKategoriaDto: UpdateKategoriaDto) {
    return `This action updates a #${id} kategoria`;
  }

  remove(id: number) {
    return `This action removes a #${id} kategoria`;
  }
}
