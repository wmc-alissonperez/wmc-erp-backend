import { Produto } from '@wmc/shared';
import { IProdutoRepository } from '../repositories/IProdutoRepository';
import { ProdutoDomainService } from '@wmc/shared';

export class GetProdutoByIdUseCase {
  constructor(
    private repository: IProdutoRepository,
    private domainService: ProdutoDomainService
  ) {}

  async execute(id: number): Promise<Produto> {
    const produto = await this.repository.findById(id);
    
    if (!produto) {
      throw new Error('Produto não encontrado');
    }

    return produto;
  }
}

