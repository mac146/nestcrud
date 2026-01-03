import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async createUser(dto: CreateUserDto): Promise<User> {
    // Check if email already exists
    const existingUser = await this.userRepo.findOneBy({ email: dto.email });
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const user = this.userRepo.create(dto); // creates new User instance
    return this.userRepo.save(user);       // saves to DB
  }

  findAllUsers(): Promise<User[]> {
    return this.userRepo.find();
  }

  async getUserById(id: number): Promise<User> {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateUser(id: number, dto: UpdateUserDto): Promise<User> {
    const user = await this.getUserById(id);
    Object.assign(user, dto);
    return this.userRepo.save(user);
  }

  async removeUser(id: number): Promise<void> {
    const result = await this.userRepo.delete(id);
    if (!result.affected) throw new NotFoundException('User not found');
  }
}
