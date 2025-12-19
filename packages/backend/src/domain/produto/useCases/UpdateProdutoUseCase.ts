import { Produto, ProdutoDomainService } from '@wmc/shared';
import { IProdutoRepository } from '../repositories/IProdutoRepository';
import { UpdateProdutoDTO } from '../../../produto/dto/update-produto.dto';

export class UpdateProdutoUseCase {
  constructor(
    private repository: IProdutoRepository,
    private domainService: ProdutoDomainService
  ) {}

  async execute(id: number, data: UpdateProdutoDTO): Promise<Produto> {
    const produtoExistente = await this.repository.findById(id);
    this.domainService.canBeUpdated(produtoExistente);

    return await this.repository.update(id, data);
  }
}

