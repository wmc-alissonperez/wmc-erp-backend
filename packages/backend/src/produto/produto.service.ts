import { Injectable } from '@nestjs/common';
import { Produto, PaginationParams, PaginatedResult } from '@wmc/shared';
import { CreateProdutoUseCase } from '../domain/produto/useCases/CreateProdutoUseCase';
import { GetProdutoByIdUseCase } from '../domain/produto/useCases/GetProdutoByIdUseCase';
import { GetAllProdutosUseCase } from '../domain/produto/useCases/GetAllProdutosUseCase';
import { UpdateProdutoUseCase } from '../domain/produto/useCases/UpdateProdutoUseCase';
import { DeleteProdutoUseCase } from '../domain/produto/useCases/DeleteProdutoUseCase';
import { CreateProdutoDTO } from './dto/create-produto.dto';
import { UpdateProdutoDTO } from './dto/update-produto.dto';

@Injectable()
export class ProdutoService {
  constructor(
    private createUseCase: CreateProdutoUseCase,
    private getByIdUseCase: GetProdutoByIdUseCase,
    private getAllUseCase: GetAllProdutosUseCase,
    private updateUseCase: UpdateProdutoUseCase,
    private deleteUseCase: DeleteProdutoUseCase
  ) {}

  async create(data: CreateProdutoDTO): Promise<Produto> {
    return await this.createUseCase.execute(data);
  }

  async findById(id: number): Promise<Produto> {
    return await this.getByIdUseCase.execute(id);
  }

  async findAll(params?: PaginationParams): Promise<PaginatedResult<Produto>> {
    return await this.getAllUseCase.execute(params);
  }

  async update(id: number, data: UpdateProdutoDTO): Promise<Produto> {
    return await this.updateUseCase.execute(id, data);
  }

  async delete(id: number): Promise<void> {
    return await this.deleteUseCase.execute(id);
  }
}

