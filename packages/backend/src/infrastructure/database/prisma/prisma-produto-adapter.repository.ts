import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Produto } from '@wmc/shared';
import { IProdutoRepository } from '../../../domain/venda/repositories/IProdutoRepository';

@Injectable()
export class PrismaProdutoAdapterRepository implements IProdutoRepository {
  constructor(private prisma: PrismaClient) {}

  async findById(id: number): Promise<Produto | null> {
    const produto = await this.prisma.produto.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!produto) {
      return null;
    }

    return Produto.fromPersistence({
      id: produto.id,
      descricao: produto.descricao,
      situacao: produto.situacao,
      preco: produto.preco,
      createdAt: produto.createdAt,
      updatedAt: produto.updatedAt,
      deletedAt: produto.deletedAt,
    });
  }
}

