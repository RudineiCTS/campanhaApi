export interface DtoTelesales {
  FormaRecebimento: string;
  dataInicio: string;
  dataFim: string;
  descricaoCampanha: string;
  fabricantes: number[];
  gatilhoPositivacao: number;
  gatilhoVenda: number;
  linhaProduto: number[];
  meta: number;
  observacao: string;
  painelCliente: File;
  painelProduct: File;
  participantes: File[];
  tipoApuracao: number;
  tipoCalculo: number;
  tipoPagamento: number;
  valorPremiacao: number;
  valorReceberIndustria: number;
}