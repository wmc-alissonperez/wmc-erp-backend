export class CreateItemVendaDTO {
  idProduto: number;
  qtde: number;
  preco?: number;
  percentualICMS: number;
}

export class CreateVendaDTO {
  idCliente: number;
  itens: CreateItemVendaDTO[];
}

