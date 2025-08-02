import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.input';

@Injectable()
export class UsersService {
  private users: string[] = [];

  getUsers() {
    return this.users;
  }

  getUser(index: string) {
    return this.users[index];
  }

  createUser(createUserDto: CreateUserDto) {
    this.users.push(createUserDto.username);
    return `${createUserDto.username} ${createUserDto.email} oluşturuldu`;
  }

  updateUser(index: string, username: string) {
    this.users[index] = username;
    return 'Kullanıcı Güncellendi';
  }
  deleteUser(index: number) {
    this.users.splice(index, 1);
    return 'Kullanıcı Silindi';
  }
}
