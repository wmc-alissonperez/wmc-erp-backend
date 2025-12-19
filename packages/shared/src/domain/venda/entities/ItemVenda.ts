import { calcularICMS, calcularTotal } from '../../../shared/rules/CalculoFiscal';

export class ItemVenda {
  private constructor(
    public readonly id: number,
    public readonly idVenda: number,
    public readonly idProduto: number,
    public readonly qtde: number,
    public readonly preco: number,
    public readonly percentualICMS: number,
    public readonly valorICMS: number,
    public readonly valorTotal: number
  ) {
    this.validate();
  }

  private validate(): void {
    if (this.qtde <= 0) {
      throw new Error('A quantidade deve ser maior que zero');
    }

    if (this.preco < 0) {
      throw new Error('O preço não pode ser negativo');
    }

    if (this.percentualICMS < 0 || this.percentualICMS > 100) {
      throw new Error('O percentual de ICMS deve estar entre 0 e 100');
    }
  }

  static create(
    idVenda: number,
    idProduto: number,
    qtde: number,
    preco: number,
    percentualICMS: number,
    id?: number
  ): ItemVenda {
    const valorICMS = calcularICMS(qtde, preco, percentualICMS);
    const valorTotal = calcularTotal(qtde, preco, valorICMS);

    return new ItemVenda(
      id || 0,
      idVenda,
      idProduto,
      qtde,
      preco,
      percentualICMS,
      valorICMS,
      valorTotal
    );
  }

  static fromPersistence(data: {
    id: number;
    idVenda: number;
    idProduto: number;
    qtde: number;
    preco: number;
    percentualICMS: number;
    valorICMS: number;
    valorTotal: number;
  }): ItemVenda {
    return new ItemVenda(
      data.id,
      data.idVenda,
      data.idProduto,
      data.qtde,
      data.preco,
      data.percentualICMS,
      data.valorICMS,
      data.valorTotal
    );
  }
}

