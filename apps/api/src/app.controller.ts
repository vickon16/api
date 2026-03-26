import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('AUTH_SERVICE') private readonly authService: ClientProxy,
  ) {}

  @Get('get-user')
  register() {
    return this.authService.send(
      { cmd: 'get-user' },
      {
        id: crypto.randomUUID(),
        name: 'John Doe',
        email: 'johndoe@gmail.com',
        password: 'password',
      },
    );
  }
}
