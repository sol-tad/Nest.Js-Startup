import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {
  getHello(): string {
    return 'hello nest JS';
  }

  getHelloWithName(name: string): string {
    return `Hello ${name}`;
  }
}
