import { Venda, PaginationParams, PaginatedResult } from '@wmc/shared';

export interface IVendaRepository {
  create(venda: Venda): Promise<Venda>;
  findById(id: number): Promise<Venda | null>;
  findAll(params?: PaginationParams): Promise<PaginatedResult<Venda>>;
  update(id: number, venda: Partial<Venda>): Promise<Venda>;
  delete(id: number): Promise<void>;
}

