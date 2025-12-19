import { Produto } from '@wmc/shared';

export interface IProdutoRepository {
  findById(id: number): Promise<Produto | null>;
}

