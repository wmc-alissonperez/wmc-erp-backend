import { IClienteRepository } from '../repositories/IClienteRepository';
import { PaginationParams, PaginatedResult, Cliente } from '@wmc/shared';

export class GetAllClientesUseCase {
  constructor(private repository: IClienteRepository) {}

  async execute(params?: PaginationParams): Promise<PaginatedResult<Cliente>> {
    return await this.repository.findAll(params);
  }
}

