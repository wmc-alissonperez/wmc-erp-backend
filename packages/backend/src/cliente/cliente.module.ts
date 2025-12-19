import { Module } from '@nestjs/common';
import { ClienteController } from './cliente.controller';
import { ClienteService } from './cliente.service';
import { PrismaService } from '../infrastructure/database/prisma/prisma.service';
import { PrismaClienteRepository } from '../infrastructure/database/prisma/prisma-cliente.repository';
import { ClienteDomainService } from '@wmc/shared';
import { CreateClienteUseCase } from '../domain/cliente/useCases/CreateClienteUseCase';
import { GetClienteByIdUseCase } from '../domain/cliente/useCases/GetClienteByIdUseCase';
import { GetAllClientesUseCase } from '../domain/cliente/useCases/GetAllClientesUseCase';
import { UpdateClienteUseCase } from '../domain/cliente/useCases/UpdateClienteUseCase';
import { DeleteClienteUseCase } from '../domain/cliente/useCases/DeleteClienteUseCase';

@Module({
  controllers: [ClienteController],
  providers: [
    PrismaService,
    {
      provide: PrismaClienteRepository,
      useFactory: (prisma: PrismaService) => {
        return new PrismaClienteRepository(prisma);
      },
      inject: [PrismaService],
    },
    {
      provide: CreateClienteUseCase,
      useFactory: (repository: PrismaClienteRepository) => {
        return new CreateClienteUseCase(repository);
      },
      inject: [PrismaClienteRepository],
    },
    {
      provide: GetClienteByIdUseCase,
      useFactory: (repository: PrismaClienteRepository) => {
        const domainService = new ClienteDomainService();
        return new GetClienteByIdUseCase(repository, domainService);
      },
      inject: [PrismaClienteRepository],
    },
    {
      provide: GetAllClientesUseCase,
      useFactory: (repository: PrismaClienteRepository) => {
        return new GetAllClientesUseCase(repository);
      },
      inject: [PrismaClienteRepository],
    },
    {
      provide: UpdateClienteUseCase,
      useFactory: (repository: PrismaClienteRepository) => {
        const domainService = new ClienteDomainService();
        return new UpdateClienteUseCase(repository, domainService);
      },
      inject: [PrismaClienteRepository],
    },
    {
      provide: DeleteClienteUseCase,
      useFactory: (repository: PrismaClienteRepository) => {
        const domainService = new ClienteDomainService();
        return new DeleteClienteUseCase(repository, domainService);
      },
      inject: [PrismaClienteRepository],
    },
    ClienteService,
  ],
})
export class ClienteModule {}

