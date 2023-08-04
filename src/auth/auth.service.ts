import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoggerService } from '../logger.service';
import { LoginUserDto } from '../users/dto/login-user.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @Inject(LoggerService) private logger: LoggerService,
  ) {}

  async validateUser(user: LoginUserDto, userResponse: User): Promise<any> {
    try {
      if (!user) {
        return null;
      }
      const passwordMatch = await bcrypt.compare(
        user.password,
        userResponse.password,
      );
      if (passwordMatch) {
        return user;
      }
      return null;
    } catch (error) {
      this.logger.error(
        `In Auth Service Error validateUser: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async signPayload(username: string, role: string, id: string): Promise<any> {
    try {
      return {
        access_token: await this.jwtService.sign({
          user: username,
          role: role,
          id: id,
        }),
      };
    } catch (error) {
      this.logger.error(
        `In Auth Service Error signPayload: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }
}
