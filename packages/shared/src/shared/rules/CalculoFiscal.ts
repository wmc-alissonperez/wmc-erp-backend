/**
 * Regras de cálculo fiscal centralizadas
 * Estas regras devem ser reutilizadas tanto no backend quanto no mobile
 */

/**
 * Calcula o valor do ICMS de um item
 * @param qtde Quantidade do item
 * @param preco Preço unitário do item
 * @param percentualICMS Percentual de ICMS (ex: 18 para 18%)
 * @returns Valor do ICMS calculado
 */
export function calcularICMS(qtde: number, preco: number, percentualICMS: number): number {
  return qtde * preco * (percentualICMS / 100);
}

/**
 * Calcula o valor total de um item
 * @param qtde Quantidade do item
 * @param preco Preço unitário do item
 * @returns Valor total calculado
 */
export function calcularTotal(qtde: number, preco: number): number {
  return qtde * preco;
}

/**
 * Calcula o valor total de ICMS de uma lista de itens
 * @param itens Array de objetos com valorICMS
 * @returns Soma total do ICMS
 */
export function calcularTotalICMS(itens: Array<{ valorICMS: number }>): number {
  return itens.reduce((sum, item) => sum + item.valorICMS, 0);
}

/**
 * Calcula o valor total de uma lista de itens
 * @param itens Array de objetos com valorTotal
 * @returns Soma total dos valores
 */
export function calcularValorTotalVenda(itens: Array<{ valorTotal: number }>): number {
  return itens.reduce((sum, item) => sum + item.valorTotal, 0);
}

