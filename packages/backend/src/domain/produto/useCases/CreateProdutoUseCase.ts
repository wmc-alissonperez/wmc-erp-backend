import { Produto } from '@wmc/shared';
import { IProdutoRepository } from '../repositories/IProdutoRepository';
import { CreateProdutoDTO } from '../../../produto/dto/create-produto.dto';

export class CreateProdutoUseCase {
  constructor(private repository: IProdutoRepository) {}

  async execute(data: CreateProdutoDTO): Promise<Produto> {
    const produto = Produto.create(data.descricao, data.situacao, undefined, data.preco);
    return await this.repository.create(produto);
  }
}

