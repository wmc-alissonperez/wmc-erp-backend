import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 3000;
  
  app.setGlobalPrefix('api');
  
  await app.listen(port);
  console.log(`Servidor rodando na porta ${port}`);
  console.log(`API disponível em http://localhost:${port}/api`);
}
bootstrap();

