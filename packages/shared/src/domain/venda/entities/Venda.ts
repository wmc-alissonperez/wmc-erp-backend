import { ItemVenda } from './ItemVenda';
import { calcularTotalICMS, calcularValorTotalVenda } from '../../../shared/rules/CalculoFiscal';

export class Venda {
  private constructor(
    public readonly id: number,
    public readonly data: Date,
    public readonly idCliente: number,
    public readonly valorICMS: number,
    public readonly valorTotal: number,
    public readonly itens: ItemVenda[],
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt: Date | null
  ) {
    this.validate();
  }

  private validate(): void {
    if (this.valorTotal <= 0) {
      throw new Error('O valor total da venda deve ser maior que zero');
    }

    if (!this.itens || this.itens.length === 0) {
      throw new Error('Deve haver ao menos um produto na venda');
    }
  }

  static create(
    idCliente: number,
    itens: ItemVenda[],
    id?: number,
    data?: Date,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date | null
  ): Venda {
    const valorTotal = calcularValorTotalVenda(itens);
    const valorICMS = calcularTotalICMS(itens);

    return new Venda(
      id || 0,
      data || new Date(),
      idCliente,
      valorICMS,
      valorTotal,
      itens,
      createdAt || new Date(),
      updatedAt || new Date(),
      deletedAt || null
    );
  }

  static fromPersistence(data: {
    id: number;
    data: Date;
    idCliente: number;
    valorICMS: number;
    valorTotal: number;
    itens: ItemVenda[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
  }): Venda {
    return new Venda(
      data.id,
      data.data,
      data.idCliente,
      data.valorICMS,
      data.valorTotal,
      data.itens,
      data.createdAt,
      data.updatedAt,
      data.deletedAt
    );
  }

  isDeleted(): boolean {
    return this.deletedAt !== null;
  }
}

