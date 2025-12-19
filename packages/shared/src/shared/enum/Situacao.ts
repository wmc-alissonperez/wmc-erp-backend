export enum Situacao {
  ATIVO = 1,
  INATIVO = 2,
}

export const SituacaoDescricao: Record<Situacao, string> = {
  [Situacao.ATIVO]: 'Ativo',
  [Situacao.INATIVO]: 'Inativo',
};

export function getSituacaoDescricao(situacao: Situacao): string {
  return SituacaoDescricao[situacao];
}

