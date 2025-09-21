import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from './entities/user.entity';
import { Repository } from 'typeorm';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email aleady exists try with another one');
    }

    const hashedPassowrd = await this.hashPassword(registerDto.password);

    const newlyCreatedUser = this.userRepository.create({
      email: registerDto.email,
      name: registerDto.name,
      password: hashedPassowrd,
      role: UserRole.USER,
    });
    const savedUser = await this.userRepository.save(newlyCreatedUser);
    const { password, ...result } = savedUser;
    return {
      user: result,
      message: 'Registration sucessfull',
    };
  }
  async createAdmin(registerDto: RegisterDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email aleady exists try with another one');
    }

    const hashedPassowrd = await this.hashPassword(registerDto.password);

    const newlyCreatedUser = this.userRepository.create({
      email: registerDto.email,
      name: registerDto.name,
      password: hashedPassowrd,
      role: UserRole.ADMIN,
    });
    const savedUser = await this.userRepository.save(newlyCreatedUser);
    const { password, ...result } = savedUser;
    return {
      user: result,
      message: 'Admin Registration sucessfull',
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: loginDto.email },
    });

    if (
      !user ||
      !(await this.verifyPassword(loginDto.password, user.password))
    ) {
      throw new UnauthorizedException('Invalid credenctials');
    }

    const tokens = this.generateTokens(user);

    const { password, ...result } = user;

    return {
      user: result,
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: 'jwt_refresh_secret',
      });

      const user = await this.userRepository.findOne({
        where: { id: payload.sub },
      });

      if (!user) {
        throw new UnauthorizedException('Invalid Token');
      }
      const accessToken = this.generateAccessToken(user);
      return { accessToken };
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  async getUserById(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });
    if(!user){
      throw new UnauthorizedException('User not found')
    }
    const {password,...result}=user
    return result
  }
  private async hashPassword(passowrd: string): Promise<string> {
    return bcrypt.hash(passowrd, 10);
  }
  private async verifyPassword(
    plainPassowrd: string,
    hashedPassowrd: string,
  ): Promise<boolean> {
    return bcrypt.compare(plainPassowrd, hashedPassowrd);
  }
  private generateTokens(user: User) {
    return {
      accessToken: this.generateAccessToken(user),
      refreshToken: this.generateRefreshToken(user),
    };
  }
  private generateAccessToken(user: User): string {
    const payload = {
      email: user.email,
      sub: user.id,
      role: user.role,
    };
    return this.jwtService.sign(payload, {
      secret: 'jwt_secret',
      expiresIn: '15m',
    });
  }
  private generateRefreshToken(user: User): string {
    const payload = {
      sub: user.id,
    };
    return this.jwtService.sign(payload, {
      secret: 'jwt_refresh_secret',
      expiresIn: '7d',
    });
  }
}
