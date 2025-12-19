import { Cliente } from '@wmc/shared';
import { IClienteRepository } from '../repositories/IClienteRepository';
import { ClienteDomainService } from '@wmc/shared';

export class GetClienteByIdUseCase {
  constructor(
    private repository: IClienteRepository,
    private domainService: ClienteDomainService
  ) {}

  async execute(id: number): Promise<Cliente> {
    const cliente = await this.repository.findById(id);
    
    if (!cliente) {
      throw new Error('Cliente não encontrado');
    }

    return cliente;
  }
}

