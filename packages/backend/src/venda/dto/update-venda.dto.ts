export class CreateItemVendaDTO {
  idProduto: number;
  qtde: number;
  preco?: number;
  percentualICMS: number;
}

export class UpdateVendaDTO {
  idCliente?: number;
  itens?: CreateItemVendaDTO[];
}

