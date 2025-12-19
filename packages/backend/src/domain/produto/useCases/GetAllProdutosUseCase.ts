import { IProdutoRepository } from '../repositories/IProdutoRepository';
import { PaginationParams, PaginatedResult, Produto } from '@wmc/shared';

export class GetAllProdutosUseCase {
  constructor(private repository: IProdutoRepository) {}

  async execute(params?: PaginationParams): Promise<PaginatedResult<Produto>> {
    return await this.repository.findAll(params);
  }
}

