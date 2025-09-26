import { CreateUserDto, LoginUserDto } from '../dto/createUserDto.dto';
import { User } from '../entities/user.entity';
import { UserService } from './../services/user.service';
import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller('users')
export class UserController {
  constructor(private readonly UserService: UserService) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.UserService.create(createUserDto);
  }

  @Get()
  async findAll() {
    return this.UserService.findAll();
  }

  @Post('login')
  async login(@Body() data: LoginUserDto) {
    const user = await this.UserService.validateUser(
      data.username,
      data.password,
    );

    if (!user) {
      return { message: 'Usuário ou senha inválidos' };
    }

    return {
      message: 'Login bem-sucedido',
      userId: user.id,
      username: user.username,
    };
  }
}
