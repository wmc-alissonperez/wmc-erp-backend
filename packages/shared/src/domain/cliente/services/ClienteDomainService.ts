import { Cliente } from '../entities/Cliente';

export class ClienteDomainService {
  
  canBeUpdated(cliente: Cliente | null): void {
    if (!cliente) {
      throw new Error('Não é permitida a edição de registros que não existam ou já foram excluídos');
    }

    if (cliente.isDeleted()) {
      throw new Error('Não é permitida a edição de registros que não existam ou já foram excluídos');
    }
  }

  canBeDeleted(cliente: Cliente | null): void {
    if (!cliente) {
      throw new Error('Cliente não encontrado');
    }

    if (cliente.isDeleted()) {
      throw new Error('Cliente já foi excluído');
    }
  }
}

