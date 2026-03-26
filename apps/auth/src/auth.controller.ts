/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  Ctx,
  MessagePattern,
  Payload,
  RmqContext,
} from '@nestjs/microservices';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern({ cmd: 'get-user' })
  async getUser(@Payload() data: any, @Ctx() context: RmqContext) {
    console.log('Getting user:', data);
    const channel = context.getChannelRef();
    const message = context.getMessage();
    console.log('Channel:', channel);
    console.log('Message:', message);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    channel.ack(message);

    const result = await this.authService.getUser(data);
    return result;
  }
}
