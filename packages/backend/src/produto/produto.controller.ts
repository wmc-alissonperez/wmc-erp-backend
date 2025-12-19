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
import { ProdutoService } from './produto.service';
import { CreateProdutoDTO } from './dto/create-produto.dto';
import { UpdateProdutoDTO } from './dto/update-produto.dto';
import { ProdutoResponseDTO } from './dto/produto-response.dto';
import { Produto } from '@wmc/shared';

@Controller('produto')
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  private toResponseDTO(produto: Produto): ProdutoResponseDTO {
    return {
      id: produto.id,
      descricao: produto.descricao,
      situacao: produto.situacao,
      preco: produto.preco,
      createdAt: produto.createdAt,
      updatedAt: produto.updatedAt,
      deletedAt: produto.deletedAt,
    };
  }

  @Post()
  async create(@Body() createProdutoDto: CreateProdutoDTO): Promise<ProdutoResponseDTO> {
    try {
      const produto = await this.produtoService.create(createProdutoDto);
      return this.toResponseDTO(produto);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number): Promise<ProdutoResponseDTO> {
    try {
      const produto = await this.produtoService.findById(id);
      return this.toResponseDTO(produto);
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
      return await this.produtoService.findAll(params);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProdutoDto: UpdateProdutoDTO,
  ): Promise<ProdutoResponseDTO> {
    try {
      const produto = await this.produtoService.update(id, updateProdutoDto);
      return this.toResponseDTO(produto);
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
      await this.produtoService.delete(id);
    } catch (error: any) {
      if (error.message.includes('não encontrado')) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }
}

