import { User } from './../entities/user.entity';
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult } from 'typeorm/browser';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.find({});
  },

  async findById(id:number){
    const user = await this.userRepository.findOne({
        where: {
            id,
        }
    })
  } 
  async create (user: User): Promise<User> {
    return await this.userRepository.save(user);
  }

  async update (user: User): Promise<User>{
    await this.findById(user.id)

    return await this.userRepository.save(user)
  }

  async delete(id: number): Promise<DeleteResult>{
    await this.findById(id)

    return await this.userRepository.delete(id)
  }
}
