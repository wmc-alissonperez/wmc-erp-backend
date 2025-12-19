import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Venda, ItemVenda, PaginationParams, PaginatedResult } from '@wmc/shared';
import { IVendaRepository } from '../../../domain/venda/repositories/IVendaRepository';

@Injectable()
export class PrismaVendaRepository implements IVendaRepository {
  constructor(private prisma: PrismaClient) {}

  async create(venda: Venda): Promise<Venda> {
    const created = await this.prisma.venda.create({
      data: {
        data: venda.data,
        idCliente: venda.idCliente,
        valorICMS: venda.valorICMS,
        valorTotal: venda.valorTotal,
        itens: {
          create: venda.itens.map((item) => ({
            idProduto: item.idProduto,
            qtde: item.qtde,
            preco: item.preco,
            percentualICMS: item.percentualICMS,
            valorICMS: item.valorICMS,
            valorTotal: item.valorTotal,
          })),
        },
      },
      include: {
        itens: true,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: number): Promise<Venda | null> {
    const venda = await this.prisma.venda.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        itens: true,
      },
    });

    if (!venda) {
      return null;
    }

    return this.toDomain(venda);
  }

  async findAll(params?: PaginationParams): Promise<PaginatedResult<Venda>> {
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.venda.findMany({
        where: {
          deletedAt: null,
        },
        include: {
          itens: true,
        },
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.venda.count({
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

  async update(id: number, venda: Partial<Venda>): Promise<Venda> {
    // Primeiro, deletar os itens existentes
    await this.prisma.itemVenda.deleteMany({
      where: { idVenda: id },
    });

    // Atualizar a venda e criar novos itens
    const updated = await this.prisma.venda.update({
      where: { id },
      data: {
        ...(venda.idCliente !== undefined && { idCliente: venda.idCliente }),
        ...(venda.valorICMS !== undefined && { valorICMS: venda.valorICMS }),
        ...(venda.valorTotal !== undefined && { valorTotal: venda.valorTotal }),
        itens: {
          create: venda.itens?.map((item) => ({
            idProduto: item.idProduto,
            qtde: item.qtde,
            preco: item.preco,
            percentualICMS: item.percentualICMS,
            valorICMS: item.valorICMS,
            valorTotal: item.valorTotal,
          })) || [],
        },
      },
      include: {
        itens: true,
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: number): Promise<void> {
    await this.prisma.venda.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  private toDomain(prismaData: any): Venda {
    const itens = prismaData.itens.map((item: any) =>
      ItemVenda.fromPersistence({
        id: item.id,
        idVenda: item.idVenda,
        idProduto: item.idProduto,
        qtde: item.qtde,
        preco: item.preco,
        percentualICMS: item.percentualICMS,
        valorICMS: item.valorICMS,
        valorTotal: item.valorTotal,
      })
    );

    return Venda.fromPersistence({
      id: prismaData.id,
      data: prismaData.data,
      idCliente: prismaData.idCliente,
      valorICMS: prismaData.valorICMS,
      valorTotal: prismaData.valorTotal,
      itens,
      createdAt: prismaData.createdAt,
      updatedAt: prismaData.updatedAt,
      deletedAt: prismaData.deletedAt,
    });
  }
}

