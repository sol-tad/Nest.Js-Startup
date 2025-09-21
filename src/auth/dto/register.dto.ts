import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Enter a valid email' })
  email: string;

  @IsNotEmpty({ message: 'name  is required' })
  @IsString({ message: 'name  must be a string' })
  @MinLength(3, { message: 'name  is must be at least 3 chars' })
  @MaxLength(50, { message: 'name can not longer than 50 chars' })
  name: string;

  @IsNotEmpty({ message: 'password  is required' })
  @MinLength(3, { message: 'password  is must be at least 3 chars' })
  password: string;
}
