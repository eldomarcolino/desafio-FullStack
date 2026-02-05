import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Criar
  create(createUserDto: CreateUserDto) {
    const user = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(user);
  }

  getAll() {
    return this.usersRepository.find();
  }

  async getById(id: number) {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user)
      throw new NotFoundException(`Usuário com ID ${id} não encontrado.`);
    return user;
  }

  // Atualizar
  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.getById(id);
    this.usersRepository.merge(user, updateUserDto);
    return this.usersRepository.save(user);
  }

  // Deletar
  async remove(id: number) {
    const user = await this.getById(id);
    return this.usersRepository.remove(user);
  }
}
