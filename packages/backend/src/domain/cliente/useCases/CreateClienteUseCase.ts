import { Cliente, Situacao } from '@wmc/shared';
import { IClienteRepository } from '../repositories/IClienteRepository';
import { CreateClienteDTO } from '../../../cliente/dto/create-cliente.dto';

export class CreateClienteUseCase {
  constructor(private repository: IClienteRepository) {}

  async execute(data: CreateClienteDTO): Promise<Cliente> {
    const situacao = data.situacao || Situacao.ATIVO;
    const cliente = Cliente.create(data.nome, situacao);
    return await this.repository.create(cliente);
  }
}

