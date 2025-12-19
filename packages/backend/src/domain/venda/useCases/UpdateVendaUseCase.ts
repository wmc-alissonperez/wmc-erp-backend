import { Venda, VendaDomainService, ItemVenda } from '@wmc/shared';
import { IVendaRepository } from '../repositories/IVendaRepository';
import { IProdutoRepository } from '../repositories/IProdutoRepository';
import { UpdateVendaDTO, CreateItemVendaDTO } from '../../../venda/dto/update-venda.dto';

export class UpdateVendaUseCase {
  constructor(
    private repository: IVendaRepository,
    private produtoRepository: IProdutoRepository,
    private domainService: VendaDomainService
  ) {}

  async execute(id: number, data: UpdateVendaDTO): Promise<Venda> {
    const vendaExistente = await this.repository.findById(id);
    this.domainService.canBeUpdated(vendaExistente);

    // Se há itens, criar os objetos ItemVenda
    let itens: ItemVenda[] | undefined;
    if (data.itens && data.itens.length > 0) {
      itens = await Promise.all(
        data.itens.map(async (itemDto: CreateItemVendaDTO) => {
          const produto = await this.produtoRepository.findById(itemDto.idProduto);
          
          if (!produto) {
            throw new Error(`Produto com id ${itemDto.idProduto} não encontrado`);
          }

          const preco = itemDto.preco !== undefined ? itemDto.preco : produto.preco;

          return ItemVenda.create(
            id,
            itemDto.idProduto,
            itemDto.qtde,
            preco,
            itemDto.percentualICMS
          );
        })
      );
    }

    // Recalcular valores se houver itens
    if (itens) {
      const valorTotal = itens.reduce((sum, item) => sum + item.valorTotal, 0);
      const valorICMS = itens.reduce((sum, item) => sum + item.valorICMS, 0);

      return await this.repository.update(id, {
        ...(data.idCliente !== undefined && { idCliente: data.idCliente }),
        valorTotal,
        valorICMS,
        itens,
      });
    }

    return await this.repository.update(id, {
      ...(data.idCliente !== undefined && { idCliente: data.idCliente }),
    });
  }
}

