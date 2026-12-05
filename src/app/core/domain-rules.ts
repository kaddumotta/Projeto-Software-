export type StatusPresenca = 'presente' | 'ausente';
export function normalizarNome(nome: string): string { return nome.trim(); }
export function nomeValido(nome: string): boolean { const n=normalizarNome(nome); return n.length>0 && n.length<=100; }
export function dataNascimentoValida(data: string, hoje: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || data > hoje) return false;
  const [a,m,d]=data.split('-').map(Number); const dt=new Date(Date.UTC(a,m-1,d));
  return dt.getUTCFullYear()===a && dt.getUTCMonth()===m-1 && dt.getUTCDate()===d;
}
export function dataAtividadeValida(data: string, hoje: string): boolean { return /^\d{4}-\d{2}-\d{2}$/.test(data) && data<=hoje; }
export function idDocumentoPresenca(pessoaId: string, atividadeId: string, data: string): string {
  if (!pessoaId || !atividadeId || !dataAtividadeValida(data,'9999-12-31')) throw new Error('INVALID_PRESENCE_KEY');
  return `${pessoaId}_${atividadeId}_${data}`;
}
export function statusValido(status: string): status is StatusPresenca { return status==='presente' || status==='ausente'; }
