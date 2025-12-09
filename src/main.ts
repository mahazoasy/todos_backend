import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Activer CORS pour Angular
  app.enableCors({
    origin: 'http://localhost:59592',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  
  // Validation globale
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    disableErrorMessages: false,
  }));
  
  await app.listen(3000);
  console.log('===================================');
  console.log('Backend démarré avec succès !');
  console.log('URL: http://localhost:3000');
  console.log('API: http://localhost:3000/todos');
  console.log('===================================');
}
bootstrap();