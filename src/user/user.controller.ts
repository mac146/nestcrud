import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() Dto: CreateUserDto): Promise<User> {
    return this.userService.createUser(Dto);
  }

  @Get()
  findAllUsers(): Promise<User[]> {
    return this.userService.findAllUsers();
  }

  
  @Get(':id')
  getUserById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<User> {
    return this.userService.getUserById(id);
  }

  
  @Patch(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ): Promise<User> {
    return this.userService.updateUser(id, dto);
  }

  
  @Delete(':id')
  removeUser(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.userService.removeUser(id);
  }
}