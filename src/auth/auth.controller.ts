import {
  Body,
  ConflictException,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { LoggerService } from '../logger.service';
import { LoginUserDto } from '../users/dto/login-user.dto';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(LoggerService) private logger: LoggerService,
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
  ) {}

  @Post('signup')
  async signUp(@Body() user: CreateUserDto): Promise<any> {
    try {
      this.logger.log(`In Auth Controller signup  user ${user.username}`);
      return await this.usersService.create(user);
    } catch (error) {
      this.logger.error(
        `In Auth Controller Signup error  ${user.username} ${error.message}`,
        error.stack,
      );
      if (error instanceof ConflictException) {
        throw new HttpException('Duplicate username', HttpStatus.CONFLICT);
      }
      throw new HttpException(
        'Internal server error ',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('login')
  async login(@Body() user: LoginUserDto): Promise<{ access_token: string }> {
    try {
      this.logger.log(`In Auth Controller Login user name ${user.username}`);
      const userResponse = await this.usersService.findOneByUserName(
        user.username,
      );
      if (!userResponse) {
        throw new UnauthorizedException();
      }
      const validatedUser = await this.authService.validateUser(
        user,
        userResponse,
      );
      if (!validatedUser) {
        throw new UnauthorizedException();
      }
      return await this.authService.signPayload(
        user.username,
        userResponse.role,
        userResponse.id,
      );
    } catch (error) {
      this.logger.error(
        `In Auth Controller Login error user name ${user.username} ${error.message}`,
        error.stack,
      );
      if (error instanceof UnauthorizedException) {
        throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
      }
      throw new HttpException(
        'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
