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
import { ClienteService } from './cliente.service';
import { CreateClienteDTO } from './dto/create-cliente.dto';
import { UpdateClienteDTO } from './dto/update-cliente.dto';
import { ClienteResponseDTO } from './dto/cliente-response.dto';
import { Cliente } from '@wmc/shared';

@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  private toResponseDTO(cliente: Cliente): ClienteResponseDTO {
    return {
      id: cliente.id,
      nome: cliente.nome,
      situacao: cliente.situacao,
      createdAt: cliente.createdAt,
      updatedAt: cliente.updatedAt,
      deletedAt: cliente.deletedAt,
    };
  }

  @Post()
  async create(@Body() createClienteDto: CreateClienteDTO): Promise<ClienteResponseDTO> {
    try {
      const cliente = await this.clienteService.create(createClienteDto);
      return this.toResponseDTO(cliente);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number): Promise<ClienteResponseDTO> {
    try {
      const cliente = await this.clienteService.findById(id);
      return this.toResponseDTO(cliente);
    } catch (error: any) {
      if (error.message.includes('não encontrado')) {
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
      return await this.clienteService.findAll(params);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateClienteDto: UpdateClienteDTO,
  ): Promise<ClienteResponseDTO> {
    try {
      const cliente = await this.clienteService.update(id, updateClienteDto);
      return this.toResponseDTO(cliente);
    } catch (error: any) {
      if (error.message.includes('não encontrado') || error.message.includes('não existam')) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    try {
      await this.clienteService.delete(id);
    } catch (error: any) {
      if (error.message.includes('não encontrado')) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }
}

