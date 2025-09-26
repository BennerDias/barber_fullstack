import { User } from './../entities/user.entity';
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult } from 'typeorm/browser';
import { CreateUserDto } from '../dto/createUserDto.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.find({});
  }

  async findById(id: number): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: {
        id,
      },
    });
    return user;
  }

  async create(data: CreateUserDto): Promise<User> {
    const saltRounds: number = 10;
    const hash: string = await bcrypt.hash(data.password, saltRounds);

    const user = this.userRepository.create({
      username: data.username,
      password_hash: hash,
    });
    return await this.userRepository.save(user);
  }

  async update(user: User): Promise<User> {
    await this.findById(user.id);

    return await this.userRepository.save(user);
  }

  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);

    return await this.userRepository.delete(id);
  }

  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findOne({ where: { username } });

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return null;
    }

    return user;
  }
}
