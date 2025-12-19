export class ItemVendaResponseDTO {
  id: number;
  idVenda: number;
  idProduto: number;
  qtde: number;
  preco: number;
  percentualICMS: number;
  valorICMS: number;
  valorTotal: number;
}

export class VendaResponseDTO {
  id: number;
  data: Date;
  idCliente: number;
  valorICMS: number;
  valorTotal: number;
  itens: ItemVendaResponseDTO[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

