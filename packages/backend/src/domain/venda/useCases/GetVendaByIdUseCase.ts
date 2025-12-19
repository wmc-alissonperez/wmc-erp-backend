import { Venda } from '@wmc/shared';
import { IVendaRepository } from '../repositories/IVendaRepository';
import { VendaDomainService } from '@wmc/shared';

export class GetVendaByIdUseCase {
  constructor(
    private repository: IVendaRepository,
    private domainService: VendaDomainService
  ) {}

  async execute(id: number): Promise<Venda> {
    const venda = await this.repository.findById(id);
    
    if (!venda) {
      throw new Error('Venda não encontrada');
    }

    return venda;
  }
}

