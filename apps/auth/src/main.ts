import { NestFactory } from '@nestjs/core';
import { AuthModule } from './auth.module';
import { ConfigService } from '@nestjs/config';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AuthModule);
  const configService = app.get(ConfigService);

  const USER = configService.get<string>('RABBITMQ_USER') || '';
  const PASS = configService.get<string>('RABBITMQ_PASS') || '';
  const HOST = configService.get<string>('RABBITMQ_HOST') || '';
  const AUTH_QUEUE = configService.get<string>('RABBITMQ_AUTH_QUEUE') || '';

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [`amqp://${USER}:${PASS}@${HOST}`],
      noAck: false, // Manually Acknowledge the request
      queue: AUTH_QUEUE,
      queueOptions: {
        durable: true, // Ensures the queue survives a broker restart
      },
    },
  });

  await app.startAllMicroservices();
}

bootstrap().catch((error) => {
  console.error('Failed to start Auth Microservice:', error);
  process.exit(1);
});
