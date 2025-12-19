import { Module } from '@nestjs/common';
import { ProdutoController } from './produto.controller';
import { ProdutoService } from './produto.service';
import { PrismaService } from '../infrastructure/database/prisma/prisma.service';
import { PrismaProdutoRepository } from '../infrastructure/database/prisma/prisma-produto.repository';
import { ProdutoDomainService } from '@wmc/shared';
import { CreateProdutoUseCase } from '../domain/produto/useCases/CreateProdutoUseCase';
import { GetProdutoByIdUseCase } from '../domain/produto/useCases/GetProdutoByIdUseCase';
import { GetAllProdutosUseCase } from '../domain/produto/useCases/GetAllProdutosUseCase';
import { UpdateProdutoUseCase } from '../domain/produto/useCases/UpdateProdutoUseCase';
import { DeleteProdutoUseCase } from '../domain/produto/useCases/DeleteProdutoUseCase';

@Module({
  controllers: [ProdutoController],
  providers: [
    PrismaService,
    {
      provide: PrismaProdutoRepository,
      useFactory: (prisma: PrismaService) => {
        return new PrismaProdutoRepository(prisma);
      },
      inject: [PrismaService],
    },
    {
      provide: CreateProdutoUseCase,
      useFactory: (repository: PrismaProdutoRepository) => {
        return new CreateProdutoUseCase(repository);
      },
      inject: [PrismaProdutoRepository],
    },
    {
      provide: GetProdutoByIdUseCase,
      useFactory: (repository: PrismaProdutoRepository) => {
        const domainService = new ProdutoDomainService();
        return new GetProdutoByIdUseCase(repository, domainService);
      },
      inject: [PrismaProdutoRepository],
    },
    {
      provide: GetAllProdutosUseCase,
      useFactory: (repository: PrismaProdutoRepository) => {
        return new GetAllProdutosUseCase(repository);
      },
      inject: [PrismaProdutoRepository],
    },
    {
      provide: UpdateProdutoUseCase,
      useFactory: (repository: PrismaProdutoRepository) => {
        const domainService = new ProdutoDomainService();
        return new UpdateProdutoUseCase(repository, domainService);
      },
      inject: [PrismaProdutoRepository],
    },
    {
      provide: DeleteProdutoUseCase,
      useFactory: (repository: PrismaProdutoRepository) => {
        const domainService = new ProdutoDomainService();
        return new DeleteProdutoUseCase(repository, domainService);
      },
      inject: [PrismaProdutoRepository],
    },
    ProdutoService,
  ],
})
export class ProdutoModule {}

