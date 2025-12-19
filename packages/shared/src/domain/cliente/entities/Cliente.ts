import { Situacao } from '../../../shared/enum/Situacao';

export class Cliente {
  private constructor(
    public readonly id: number,
    public readonly nome: string,
    public readonly situacao: number,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt: Date | null
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.nome || this.nome.trim().length === 0) {
      throw new Error('O nome do cliente é obrigatório');
    }

    if (this.nome.trim().length < 1 || this.nome.trim().length > 120) {
      throw new Error('O nome do cliente deve ter entre 1 e 120 caracteres');
    }
  }

  static create(
    nome: string,
    situacao: Situacao = Situacao.ATIVO,
    id?: number,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date | null
  ): Cliente {
    return new Cliente(
      id || 0,
      nome,
      situacao,
      createdAt || new Date(),
      updatedAt || new Date(),
      deletedAt || null
    );
  }

  static fromPersistence(data: {
    id: number;
    nome: string;
    situacao: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
  }): Cliente {
    return new Cliente(
      data.id,
      data.nome,
      data.situacao as Situacao,
      data.createdAt,
      data.updatedAt,
      data.deletedAt
    );
  }

  isDeleted(): boolean {
    return this.deletedAt !== null;
  }

  isActive(): boolean {
    return this.situacao === Situacao.ATIVO && !this.isDeleted();
  }
}

