import { Cliente, ClienteDomainService } from '@wmc/shared';
import { IClienteRepository } from '../repositories/IClienteRepository';
import { UpdateClienteDTO } from '../../../cliente/dto/update-cliente.dto';

export class UpdateClienteUseCase {
  constructor(
    private repository: IClienteRepository,
    private domainService: ClienteDomainService
  ) {}

  async execute(id: number, data: UpdateClienteDTO): Promise<Cliente> {
    const clienteExistente = await this.repository.findById(id);
    this.domainService.canBeUpdated(clienteExistente);

    return await this.repository.update(id, data);
  }
}

