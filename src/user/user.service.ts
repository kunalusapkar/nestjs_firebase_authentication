import { BadRequestException, Injectable } from '@nestjs/common';
import { FirebaseAdmin } from 'config/firebaseauth.setup';
import { UserRegisterDto } from './dto/user-register.dto';
import { UserLoginDto } from './dto';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom, map } from 'rxjs';
import { ConfigService } from '@nestjs/config';
import { NewUser, TokenResponse } from './interfaces/user.inteface';

@Injectable()
export class UserService {
  constructor(
    private readonly admin: FirebaseAdmin,
    private readonly httpService: HttpService,
    private config: ConfigService,
  ) {}

  async createUser(userRequest: UserRegisterDto): Promise<NewUser> {
    const { email, password, firstName, lastName, role } = userRequest;
    const app = this.admin.setup();

    try {
      const createdUser = await app.auth().createUser({
        email,
        password,
        displayName: `${firstName} ${lastName}`,
      });
      await app.auth().setCustomUserClaims(createdUser?.uid, { role });
      const response = {
        full_name: createdUser?.displayName,
        email: createdUser?.email,
      } as NewUser;
      return response;
    } catch (error) {
      throw new BadRequestException(error?.message);
    }
  }

  async login(loginRequest: UserLoginDto): Promise<TokenResponse> {
    try {
      const url = this.config.get('FIREAUTH_LOGIN_URL');
      const { email, password } = loginRequest;
      const userRequest = {
        email,
        password,
        returnSecureToken: true,
      };
      const ApiResponse = await lastValueFrom(
        this.httpService.post(url, userRequest).pipe(map((resp) => resp.data)),
      );
      const response = {
        access_token: ApiResponse?.idToken,
      } as TokenResponse;
      return response;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
