import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { UserRegisterDto } from './dto/user-register.dto';
import { UserLoginDto } from './dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Post('/register')
  signUp(@Body() userRequest: UserRegisterDto) {
    return this.userService.createUser(userRequest);
  }

  @Post('/login')
  @HttpCode(HttpStatus.OK)
  signIn(@Body() loginRequest: UserLoginDto) {
    return this.userService.login(loginRequest);
  }

}
