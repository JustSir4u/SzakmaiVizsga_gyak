import {
	IsInt,
	IsOptional,
	IsString,
} from 'class-validator';

export class CreateAruDto {
	@IsString()
	nev: string;

	@IsOptional()
	@IsInt()
	kategoriaId?: number;

	@IsOptional()
	@IsString()
	leiras?: string;

	@IsOptional()
	@IsInt()
	keszlet?: number;

	@IsOptional()
	@IsInt()
	ar?: number;

	@IsOptional()
	@IsString()
	kepUrl?: string;
}
