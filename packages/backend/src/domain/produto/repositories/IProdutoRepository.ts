import { Produto, PaginationParams, PaginatedResult } from '@wmc/shared';

export interface IProdutoRepository {
  create(produto: Produto): Promise<Produto>;
  findById(id: number): Promise<Produto | null>;
  findAll(params?: PaginationParams): Promise<PaginatedResult<Produto>>;
  update(id: number, produto: Partial<Produto>): Promise<Produto>;
  delete(id: number): Promise<void>;
}

