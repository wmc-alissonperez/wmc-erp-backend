import { Injectable } from '@nestjs/common';
import { Venda, PaginationParams, PaginatedResult } from '@wmc/shared';
import { CreateVendaUseCase } from '../domain/venda/useCases/CreateVendaUseCase';
import { GetVendaByIdUseCase } from '../domain/venda/useCases/GetVendaByIdUseCase';
import { GetAllVendasUseCase } from '../domain/venda/useCases/GetAllVendasUseCase';
import { UpdateVendaUseCase } from '../domain/venda/useCases/UpdateVendaUseCase';
import { DeleteVendaUseCase } from '../domain/venda/useCases/DeleteVendaUseCase';
import { CreateVendaDTO } from './dto/create-venda.dto';
import { UpdateVendaDTO } from './dto/update-venda.dto';

@Injectable()
export class VendaService {
  constructor(
    private createUseCase: CreateVendaUseCase,
    private getByIdUseCase: GetVendaByIdUseCase,
    private getAllUseCase: GetAllVendasUseCase,
    private updateUseCase: UpdateVendaUseCase,
    private deleteUseCase: DeleteVendaUseCase
  ) {}

  async create(data: CreateVendaDTO): Promise<Venda> {
    return await this.createUseCase.execute(data);
  }

  async findById(id: number): Promise<Venda> {
    return await this.getByIdUseCase.execute(id);
  }

  async findAll(params?: PaginationParams): Promise<PaginatedResult<Venda>> {
    return await this.getAllUseCase.execute(params);
  }

  async update(id: number, data: UpdateVendaDTO): Promise<Venda> {
    return await this.updateUseCase.execute(id, data);
  }

  async delete(id: number): Promise<void> {
    return await this.deleteUseCase.execute(id);
  }
}

