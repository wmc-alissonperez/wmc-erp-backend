import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Cliente, PaginationParams, PaginatedResult } from '@wmc/shared';
import { IClienteRepository } from '../../../domain/cliente/repositories/IClienteRepository';

@Injectable()
export class PrismaClienteRepository implements IClienteRepository {
  constructor(private prisma: PrismaClient) {}

  async create(cliente: Cliente): Promise<Cliente> {
    const created = await this.prisma.cliente.create({
      data: {
        nome: cliente.nome,
        situacao: cliente.situacao,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: number): Promise<Cliente | null> {
    const cliente = await this.prisma.cliente.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!cliente) {
      return null;
    }

    return this.toDomain(cliente);
  }

  async findAll(params?: PaginationParams): Promise<PaginatedResult<Cliente>> {
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.cliente.findMany({
        where: {
          deletedAt: null,
        },
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.cliente.count({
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

  async update(id: number, cliente: Partial<Cliente>): Promise<Cliente> {
    const updated = await this.prisma.cliente.update({
      where: { id },
      data: {
        ...(cliente.nome && { nome: cliente.nome }),
        ...(cliente.situacao !== undefined && { situacao: cliente.situacao }),
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: number): Promise<void> {
    await this.prisma.cliente.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  private toDomain(prismaData: any): Cliente {
    return Cliente.fromPersistence({
      id: prismaData.id,
      nome: prismaData.nome,
      situacao: prismaData.situacao,
      createdAt: prismaData.createdAt,
      updatedAt: prismaData.updatedAt,
      deletedAt: prismaData.deletedAt,
    });
  }
}

