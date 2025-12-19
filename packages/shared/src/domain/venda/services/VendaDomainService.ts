import { Venda } from '../entities/Venda';
import { ItemVenda } from '../entities/ItemVenda';

export class VendaDomainService {
  
  canBeUpdated(venda: Venda | null): void {
    if (!venda) {
      throw new Error('Não é permitida a edição de registros que não existam ou já foram excluídos');
    }

    if (venda.isDeleted()) {
      throw new Error('Não é permitida a edição de registros que não existam ou já foram excluídos');
    }
  }

  canBeDeleted(venda: Venda | null): void {
    if (!venda) {
      throw new Error('Venda não encontrada');
    }

    if (venda.isDeleted()) {
      throw new Error('Venda já foi excluída');
    }
  }

  validateItens(itens: ItemVenda[]): void {
    if (!itens || itens.length === 0) {
      throw new Error('Deve haver ao menos um produto na venda');
    }
  }
}

