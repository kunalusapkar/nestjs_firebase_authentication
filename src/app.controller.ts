import { Controller, Get } from '@nestjs/common';
import { Auth } from './decorators/auth.decorator';

@Controller()
export class AppController {

  @Get("/admin")
    @Auth("ADMIN")
    admin() {
        return "Welcome Admin!";
    }

    @Get("/developer")
    @Auth("DEVELOPER")
    developer() {
        return "Welcome Developer!";
    }

    @Get("/user")
    @Auth("USER")
    user() {
        return "Welcome user!";
    }
}
