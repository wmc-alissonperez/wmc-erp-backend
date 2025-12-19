import { ClienteDomainService } from '@wmc/shared';
import { IClienteRepository } from '../repositories/IClienteRepository';

export class DeleteClienteUseCase {
  constructor(
    private repository: IClienteRepository,
    private domainService: ClienteDomainService
  ) {}

  async execute(id: number): Promise<void> {
    const cliente = await this.repository.findById(id);
    this.domainService.canBeDeleted(cliente);
    
    await this.repository.delete(id);
  }
}

