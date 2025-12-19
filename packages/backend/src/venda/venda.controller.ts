import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { VendaService } from './venda.service';
import { CreateVendaDTO } from './dto/create-venda.dto';
import { UpdateVendaDTO } from './dto/update-venda.dto';
import { VendaResponseDTO, ItemVendaResponseDTO } from './dto/venda-response.dto';
import { Venda } from '@wmc/shared';

@Controller('venda')
export class VendaController {
  constructor(private readonly vendaService: VendaService) {}

  private toResponseDTO(venda: Venda): VendaResponseDTO {
    return {
      id: venda.id,
      data: venda.data,
      idCliente: venda.idCliente,
      valorICMS: venda.valorICMS,
      valorTotal: venda.valorTotal,
      itens: venda.itens.map((item): ItemVendaResponseDTO => ({
        id: item.id,
        idVenda: item.idVenda,
        idProduto: item.idProduto,
        qtde: item.qtde,
        preco: item.preco,
        percentualICMS: item.percentualICMS,
        valorICMS: item.valorICMS,
        valorTotal: item.valorTotal,
      })),
      createdAt: venda.createdAt,
      updatedAt: venda.updatedAt,
      deletedAt: venda.deletedAt,
    };
  }

  @Post()
  async create(@Body() createVendaDto: CreateVendaDTO): Promise<VendaResponseDTO> {
    try {
      const venda = await this.vendaService.create(createVendaDto);
      return this.toResponseDTO(venda);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number): Promise<VendaResponseDTO> {
    try {
      const venda = await this.vendaService.findById(id);
      return this.toResponseDTO(venda);
    } catch (error: any) {
      if (error.message.includes('não encontrada')) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }

  @Get()
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    try {
      const params = {
        page: page ? parseInt(page) : undefined,
        limit: limit ? parseInt(limit) : undefined,
      };
      return await this.vendaService.findAll(params);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateVendaDto: UpdateVendaDTO,
  ): Promise<VendaResponseDTO> {
    try {
      const venda = await this.vendaService.update(id, updateVendaDto);
      return this.toResponseDTO(venda);
    } catch (error: any) {
      if (error.message.includes('não encontrada') || error.message.includes('não existam')) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    try {
      await this.vendaService.delete(id);
    } catch (error: any) {
      if (error.message.includes('não encontrada')) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }
}

