import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { KategoriaService } from './kategoria.service';
import { CreateKategoriaDto } from './dto/create-kategoria.dto';
import { UpdateKategoriaDto } from './dto/update-kategoria.dto';

@Controller('api/categories')
export class KategoriaController {
  constructor(private readonly kategoriaService: KategoriaService) {}

  @Post()
  create(@Body() createKategoriaDto: CreateKategoriaDto) {
    return this.kategoriaService.create(createKategoriaDto);
  }

  @Get()
  findAll() {
    return this.kategoriaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.kategoriaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateKategoriaDto: UpdateKategoriaDto) {
    return this.kategoriaService.update(+id, updateKategoriaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.kategoriaService.remove(+id);
  }
}
