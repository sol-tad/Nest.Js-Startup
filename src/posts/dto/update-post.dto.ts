import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdatePostDto {
  @IsOptional()
  @IsNotEmpty({ message: 'Title is required' })
  @IsString({ message: 'Title must be a string' })
  @MinLength(3, { message: 'Title is must be at least 3 chars' })
  @MaxLength(50, { message: 'Titleca not logner that 50 chars' })
  title?: string;


  @IsOptional()
  @IsNotEmpty({ message: 'content  is required' })
  @IsString({ message: 'content  must be a string' })
  @MinLength(3, { message: 'content  is must be at least 3 chars' })
  @MaxLength(50, { message: 'content can not logner that 50 chars' })
  content?: string;
  
  @IsOptional()
  @IsNotEmpty({ message: 'author name  is required' })
  @IsString({ message: 'author name  must be a string' })
  @MinLength(3, { message: 'author name  is must be at least 3 chars' })
  @MaxLength(50, { message: 'author name can not logner that 50 chars' })
  authorName?: string;
}
