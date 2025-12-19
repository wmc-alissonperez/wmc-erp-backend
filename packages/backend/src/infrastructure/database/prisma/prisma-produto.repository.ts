import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Produto, PaginationParams, PaginatedResult } from '@wmc/shared';
import { IProdutoRepository } from '../../../domain/produto/repositories/IProdutoRepository';

@Injectable()
export class PrismaProdutoRepository implements IProdutoRepository {
  constructor(private prisma: PrismaClient) {}

  async create(produto: Produto): Promise<Produto> {
    const created = await this.prisma.produto.create({
      data: {
        descricao: produto.descricao,
        situacao: produto.situacao,
        preco: produto.preco,
      },
    });

    return this.toDomain(created);
  }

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

    return this.toDomain(produto);
  }

  async findAll(params?: PaginationParams): Promise<PaginatedResult<Produto>> {
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.produto.findMany({
        where: {
          deletedAt: null,
        },
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.produto.count({
        where: {
          deletedAt: null,
        },
      }),
    ]);

    return {
      data: data.map((item) => this.toDomain(item)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async update(id: number, produto: Partial<Produto>): Promise<Produto> {
    const updated = await this.prisma.produto.update({
      where: { id },
      data: {
        ...(produto.descricao && { descricao: produto.descricao }),
        ...(produto.situacao !== undefined && { situacao: produto.situacao }),
        ...(produto.preco !== undefined && { preco: produto.preco }),
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: number): Promise<void> {
    await this.prisma.produto.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  private toDomain(prismaData: any): Produto {
    return Produto.fromPersistence({
      id: prismaData.id,
      descricao: prismaData.descricao,
      situacao: prismaData.situacao,
      preco: prismaData.preco,
      createdAt: prismaData.createdAt,
      updatedAt: prismaData.updatedAt,
      deletedAt: prismaData.deletedAt,
    });
  }
}

