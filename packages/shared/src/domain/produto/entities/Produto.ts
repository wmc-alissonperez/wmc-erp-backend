export class Produto {
  private constructor(
    public readonly id: number,
    public readonly descricao: string,
    public readonly situacao: number,
    public readonly preco: number,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt: Date | null
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.descricao || this.descricao.trim().length === 0) {
      throw new Error('A descrição do produto é obrigatória');
    }

    if (this.descricao.trim().length < 1 || this.descricao.trim().length > 120) {
      throw new Error('A descrição do produto deve ter no entre 1 e 120 caracteres');
    }

    if (this.preco < 0) {
      throw new Error('O preço do produto deve ser maior que 0');
    }
  }

  static create(
    descricao: string,
    situacao: number = 1,
    id?: number,
    preco: number = 0.0,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date | null
  ): Produto {
    return new Produto(
      id || 0,
      descricao,
      situacao,
      preco,
      createdAt || new Date(),
      updatedAt || new Date(),
      deletedAt || null
    );
  }

  static fromPersistence(data: {
    id: number;
    descricao: string;
    situacao: number;
    preco: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
  }): Produto {
    return new Produto(
      data.id,
      data.descricao,
      data.situacao,
      data.preco,
      data.createdAt,
      data.updatedAt,
      data.deletedAt
    );
  }

  isDeleted(): boolean {
    return this.deletedAt !== null;
  }

  isActive(): boolean {
    return this.situacao === 1 && !this.isDeleted();
  }
}

