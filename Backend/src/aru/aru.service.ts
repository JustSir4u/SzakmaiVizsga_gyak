import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAruDto } from './dto/create-aru.dto';
import { UpdateAruDto } from './dto/update-aru.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AruService {
  constructor(private readonly prisma: PrismaService) {}

  create(createAruDto: CreateAruDto) {
    return this.prisma.aru.create({
      data: createAruDto,
    });
  }

  findAll() {
    return this.prisma.aru.findMany({
      include: {
        kategoria: true,
      },
    });
  }

  async findOne(id: number) {
    const aru = await this.prisma.aru.findUnique({
      where: { id },
      include: {
        kategoria: true,
      },
    });

    if (!aru) {
      throw new NotFoundException('A keresett virág nem található.');
    }

    return aru;
  }

  async update(id: number, updateAruDto: UpdateAruDto) {
    const existingAru = await this.prisma.aru.findUnique({
      where: { id },
    });

    if (!existingAru) {
      throw new NotFoundException('A keresett virág nem található.');
    }

    return this.prisma.aru.update({
      where: { id },
      data: {
        nev: updateAruDto.nev,
        leiras: updateAruDto.leiras,
        keszlet: updateAruDto.keszlet,
        ar: updateAruDto.ar,
      },
    });
  }

  async remove(id: number) {
    const existingAru = await this.prisma.aru.findUnique({
      where: { id },
    });

    if (!existingAru) {
      throw new NotFoundException('A keresett virág nem található.');
    }

    return this.prisma.aru.delete({
      where: { id },
    });
  }
}
