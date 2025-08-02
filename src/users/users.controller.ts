import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.input';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get()
  findAll() {
    return this.usersService.getUsers();
  }

  @Get(':index')
  findOne(@Param('index') index: string) {
    return this.usersService.getUser(index);
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  @Put(':index')
  update(@Param('index') index: string, @Body() username: string) {
    return this.usersService.updateUser(index, username);
  }

  @Delete(':index')
  delete(@Param('index') index: number) {
    return this.usersService.deleteUser(index);
  }
}
