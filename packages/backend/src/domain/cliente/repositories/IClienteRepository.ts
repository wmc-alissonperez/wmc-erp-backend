import { Cliente, PaginationParams, PaginatedResult } from '@wmc/shared';

export interface IClienteRepository {
  create(cliente: Cliente): Promise<Cliente>;
  findById(id: number): Promise<Cliente | null>;
  findAll(params?: PaginationParams): Promise<PaginatedResult<Cliente>>;
  update(id: number, cliente: Partial<Cliente>): Promise<Cliente>;
  delete(id: number): Promise<void>;
}

