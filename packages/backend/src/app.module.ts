import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ProdutoModule } from './produto/produto.module';
import { ClienteModule } from './cliente/cliente.module';
import { VendaModule } from './venda/venda.module';

@Module({
  imports: [ProdutoModule, ClienteModule, VendaModule],
  controllers: [AppController],
})
export class AppModule {}

