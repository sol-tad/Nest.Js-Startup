import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  //inject service that comes from another module
  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      {
        id: 1,
        name: 'solatd',
      },
      {
        id: 2,
        name: 'beza',
      },
      {
        id: 3,
        name: 'hiwi',
      },
    ];
  }
  getUserById(id: number) {
    const user = this.getAllUsers().find((user) => user.id === id);
    return user;
  }

  getWelcomeMessage(userId: number) {
    const user = this.getUserById(userId);
    if (!user) {
      return 'User not found!';
    }
    return this.helloService.getHelloWithName(user?.name);
  }
}
