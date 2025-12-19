import { ProdutoDomainService } from '@wmc/shared';
import { IProdutoRepository } from '../repositories/IProdutoRepository';

export class DeleteProdutoUseCase {
  constructor(
    private repository: IProdutoRepository,
    private domainService: ProdutoDomainService
  ) {}

  async execute(id: number): Promise<void> {
    const produto = await this.repository.findById(id);
    this.domainService.canBeDeleted(produto);
    
    await this.repository.delete(id);
  }
}

