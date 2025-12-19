import { Module } from '@nestjs/common';
import { VendaController } from './venda.controller';
import { VendaService } from './venda.service';
import { PrismaService } from '../infrastructure/database/prisma/prisma.service';
import { PrismaVendaRepository } from '../infrastructure/database/prisma/prisma-venda.repository';
import { PrismaProdutoAdapterRepository } from '../infrastructure/database/prisma/prisma-produto-adapter.repository';
import { VendaDomainService } from '@wmc/shared';
import { CreateVendaUseCase } from '../domain/venda/useCases/CreateVendaUseCase';
import { GetVendaByIdUseCase } from '../domain/venda/useCases/GetVendaByIdUseCase';
import { GetAllVendasUseCase } from '../domain/venda/useCases/GetAllVendasUseCase';
import { UpdateVendaUseCase } from '../domain/venda/useCases/UpdateVendaUseCase';
import { DeleteVendaUseCase } from '../domain/venda/useCases/DeleteVendaUseCase';

@Module({
  controllers: [VendaController],
  providers: [
    PrismaService,
    {
      provide: PrismaVendaRepository,
      useFactory: (prisma: PrismaService) => {
        return new PrismaVendaRepository(prisma);
      },
      inject: [PrismaService],
    },
    {
      provide: PrismaProdutoAdapterRepository,
      useFactory: (prisma: PrismaService) => {
        return new PrismaProdutoAdapterRepository(prisma);
      },
      inject: [PrismaService],
    },
    {
      provide: CreateVendaUseCase,
      useFactory: (
        vendaRepository: PrismaVendaRepository,
        produtoRepository: PrismaProdutoAdapterRepository
      ) => {
        return new CreateVendaUseCase(vendaRepository, produtoRepository);
      },
      inject: [PrismaVendaRepository, PrismaProdutoAdapterRepository],
    },
    {
      provide: GetVendaByIdUseCase,
      useFactory: (repository: PrismaVendaRepository) => {
        const domainService = new VendaDomainService();
        return new GetVendaByIdUseCase(repository, domainService);
      },
      inject: [PrismaVendaRepository],
    },
    {
      provide: GetAllVendasUseCase,
      useFactory: (repository: PrismaVendaRepository) => {
        return new GetAllVendasUseCase(repository);
      },
      inject: [PrismaVendaRepository],
    },
    {
      provide: UpdateVendaUseCase,
      useFactory: (
        vendaRepository: PrismaVendaRepository,
        produtoRepository: PrismaProdutoAdapterRepository
      ) => {
        const domainService = new VendaDomainService();
        return new UpdateVendaUseCase(vendaRepository, produtoRepository, domainService);
      },
      inject: [PrismaVendaRepository, PrismaProdutoAdapterRepository],
    },
    {
      provide: DeleteVendaUseCase,
      useFactory: (repository: PrismaVendaRepository) => {
        const domainService = new VendaDomainService();
        return new DeleteVendaUseCase(repository, domainService);
      },
      inject: [PrismaVendaRepository],
    },
    VendaService,
  ],
})
export class VendaModule {}

