import { 
    IsInt,
    IsString 
} from 'class-validator';

export class CreateKategoriaDto {
	@IsInt()
	id: number;

	@IsString()
	nev: string;
}
