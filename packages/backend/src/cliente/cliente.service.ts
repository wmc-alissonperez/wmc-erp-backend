import { Injectable } from '@nestjs/common';
import { Cliente, PaginationParams, PaginatedResult } from '@wmc/shared';
import { CreateClienteUseCase } from '../domain/cliente/useCases/CreateClienteUseCase';
import { GetClienteByIdUseCase } from '../domain/cliente/useCases/GetClienteByIdUseCase';
import { GetAllClientesUseCase } from '../domain/cliente/useCases/GetAllClientesUseCase';
import { UpdateClienteUseCase } from '../domain/cliente/useCases/UpdateClienteUseCase';
import { DeleteClienteUseCase } from '../domain/cliente/useCases/DeleteClienteUseCase';
import { CreateClienteDTO } from './dto/create-cliente.dto';
import { UpdateClienteDTO } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService {
  constructor(
    private createUseCase: CreateClienteUseCase,
    private getByIdUseCase: GetClienteByIdUseCase,
    private getAllUseCase: GetAllClientesUseCase,
    private updateUseCase: UpdateClienteUseCase,
    private deleteUseCase: DeleteClienteUseCase
  ) {}

  async create(data: CreateClienteDTO): Promise<Cliente> {
    return await this.createUseCase.execute(data);
  }

  async findById(id: number): Promise<Cliente> {
    return await this.getByIdUseCase.execute(id);
  }

  async findAll(params?: PaginationParams): Promise<PaginatedResult<Cliente>> {
    return await this.getAllUseCase.execute(params);
  }

  async update(id: number, data: UpdateClienteDTO): Promise<Cliente> {
    return await this.updateUseCase.execute(id, data);
  }

  async delete(id: number): Promise<void> {
    return await this.deleteUseCase.execute(id);
  }
}

