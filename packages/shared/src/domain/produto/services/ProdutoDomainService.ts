import { Produto } from '../entities/Produto';

export class ProdutoDomainService {
  
  canBeUpdated(produto: Produto | null): void {
    if (!produto) {
      throw new Error('Não é permitida a edição de registros que não existam ou já foram excluídos');
    }

    if (produto.isDeleted()) {
      throw new Error('Não é permitida a edição de registros que não existam ou já foram excluídos');
    }
  }

  canBeDeleted(produto: Produto | null): void {
    if (!produto) {
      throw new Error('Produto não encontrado');
    }

    if (produto.isDeleted()) {
      throw new Error('Produto já foi excluído');
    }
  }
}

