import { Venda, ItemVenda } from '@wmc/shared';
import { IVendaRepository } from '../repositories/IVendaRepository';
import { IProdutoRepository } from '../repositories/IProdutoRepository';
import { CreateVendaDTO, CreateItemVendaDTO } from '../../../venda/dto/create-venda.dto';

export class CreateVendaUseCase {
  constructor(
    private vendaRepository: IVendaRepository,
    private produtoRepository: IProdutoRepository
  ) {}

  async execute(data: CreateVendaDTO): Promise<Venda> {
    // Buscar preços dos produtos e criar itens temporários
    const itensTemp: Array<{
      idProduto: number;
      qtde: number;
      preco: number;
      percentualICMS: number;
    }> = await Promise.all(
      data.itens.map(async (itemDto: CreateItemVendaDTO) => {
        const produto = await this.produtoRepository.findById(itemDto.idProduto);
        
        if (!produto) {
          throw new Error(`Produto com id ${itemDto.idProduto} não encontrado`);
        }

        // Usar preço do produto se não foi informado, senão usar o preço informado
        const preco = itemDto.preco !== undefined ? itemDto.preco : produto.preco;

        return {
          idProduto: itemDto.idProduto,
          qtde: itemDto.qtde,
          preco,
          percentualICMS: itemDto.percentualICMS,
        };
      })
    );

    // Criar itens com idVenda temporário (será atualizado após criar a venda)
    const itens: ItemVenda[] = itensTemp.map((item) =>
      ItemVenda.create(0, item.idProduto, item.qtde, item.preco, item.percentualICMS)
    );

    // Criar venda com os itens calculados
    const venda = Venda.create(data.idCliente, itens);

    // Criar no banco (o repository vai criar os itens com o idVenda correto)
    const vendaCriada = await this.vendaRepository.create(venda);

    return vendaCriada;
  }
}

