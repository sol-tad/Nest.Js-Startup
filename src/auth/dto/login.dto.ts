import {
  IsEmail,
  IsNotEmpty,
  MinLength,
} from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Enter a valid email' })
  email: string;

  @IsNotEmpty({ message: 'password  is required' })
  @MinLength(3, { message: 'password  is must be at least 3 chars' })
  password: string;
}
