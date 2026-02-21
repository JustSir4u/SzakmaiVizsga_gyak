import { PartialType } from '@nestjs/mapped-types';
import { CreateAruDto } from './create-aru.dto';

export class UpdateAruDto extends PartialType(CreateAruDto) {}
