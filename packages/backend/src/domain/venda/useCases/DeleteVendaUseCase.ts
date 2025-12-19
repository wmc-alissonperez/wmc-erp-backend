import { VendaDomainService } from '@wmc/shared';
import { IVendaRepository } from '../repositories/IVendaRepository';

export class DeleteVendaUseCase {
  constructor(
    private repository: IVendaRepository,
    private domainService: VendaDomainService
  ) {}

  async execute(id: number): Promise<void> {
    const venda = await this.repository.findById(id);
    this.domainService.canBeDeleted(venda);
    
    await this.repository.delete(id);
  }
}

