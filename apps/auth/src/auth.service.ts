/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  async getUser(data: any) {
    console.log('Getting user:', data);
    await Promise.resolve(() => setTimeout(() => {}, 100));

    return {
      data,
      message: 'User found successfully',
    };
  }
}
