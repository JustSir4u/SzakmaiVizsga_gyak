import { Controller, Get, Post, Body, Patch, Param, Delete, BadRequestException } from '@nestjs/common';
import { AruService } from './aru.service';
import { CreateAruDto } from './dto/create-aru.dto';
import { UpdateAruDto } from './dto/update-aru.dto';

@Controller('api/flowers')
export class AruController {
  constructor(private readonly aruService: AruService) {}

  @Post()
  create(@Body() createAruDto: CreateAruDto) {
    return this.aruService.create(createAruDto);
  }

  @Get()
  findAll() {
    return this.aruService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.aruService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAruDto: UpdateAruDto) {
    return this.aruService.update(+id, updateAruDto);
  }

  @Patch()
  updateByBodyId(@Body() payload: UpdateAruDto & { id?: number }) {
    const { id, ...updateAruDto } = payload;

    if (!id || !Number.isInteger(id)) {
      throw new BadRequestException('Az id megadása kötelező.');
    }

    return this.aruService.update(id, updateAruDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.aruService.remove(+id);
  }
}
