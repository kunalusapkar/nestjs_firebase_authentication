import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { FirebaseAdmin } from '../../config/firebaseauth.setup';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private readonly admin: FirebaseAdmin,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      const app = this.admin.setup();
      const idToken = context
        .getArgs()[0]
        ?.headers?.authorization.split(' ')[1];
      
      const permissions = this.reflector.get<string[]>(
        'permissions',
        context.getHandler(),
      );
      const userData = await app.auth().verifyIdToken(idToken);
      // console.log("idToken-->",userData)
      if (userData.role === permissions[0]) {
        return true;
      }
      throw new UnauthorizedException();
    } catch (error) {
      console.log('Error', error);
      throw new UnauthorizedException();
    }
  }
}
