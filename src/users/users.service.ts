import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { LoggerService } from '../logger.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @Inject(LoggerService) private logger: LoggerService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    this.logger.log(`In User Service create user ${createUserDto.username}`);
    try {
      const user = await this.findOneByUserName(createUserDto.username);
      if (user) {
        throw new ConflictException();
      }
      createUserDto.password = await bcrypt.hash(createUserDto.password, 10);
      return await this.userRepository.save(
        this.userRepository.create(createUserDto),
      );
    } catch (error) {
      this.logger.error(
        `In User Service Error creating user: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async findOneByUserName(username: string): Promise<User> {
    this.logger.log(`In User Service findOneByUserName ${username}`);
    try {
      return await this.userRepository.findOne({
        where: {
          username,
        },
      });
    } catch (error) {
      this.logger.error(
        `In User Service Error findOneByUserName retrieving user: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  
  async fetchAssigneeId(role: string): Promise<string> {
    this.logger.log(`In Patient Service fetchAssigneeId By role ${role}`);
    try {
      const data =  await this.userRepository.findOne({
        where: {
          role,
        },
      });
      const assigneeId = data.id;
      return assigneeId;
    } catch (error) {
      this.logger.error(
        `In User Service Error fetchAssigneeId By role: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async fetchProviderAssigneeId(role: string, uniqueId): Promise<string> {
    this.logger.log(`In Patient Service fetchProviderAssigneeId By role ${role} and Unique ID:${uniqueId}`);
    try {
      const data =  await this.userRepository.findOne({
        where: {
          role,
          uniqueId
        },
      });
      const assigneeId = data.id;
      return assigneeId;
    } catch (error) {
      this.logger.error(
        `In User Service Error fetchProviderAssigneeId has error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }
}
