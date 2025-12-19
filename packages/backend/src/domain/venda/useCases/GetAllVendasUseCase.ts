import { IVendaRepository } from '../repositories/IVendaRepository';
import { PaginationParams, PaginatedResult, Venda } from '@wmc/shared';

export class GetAllVendasUseCase {
  constructor(private repository: IVendaRepository) {}

  async execute(params?: PaginationParams): Promise<PaginatedResult<Venda>> {
    return await this.repository.findAll(params);
  }
}

