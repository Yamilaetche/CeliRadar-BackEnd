import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 👇 ESTO ES LO QUE FALTABA
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // CORS
  app.enableCors({
    origin: 'http://localhost:5173',
    methods: 'GET,POST,PUT,DELETE',
    credentials: true,
  });

  await app.listen(3001);
  console.log("🚀 Servidor corriendo en http://localhost:3001");
}
bootstrap();
