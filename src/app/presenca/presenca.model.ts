export type StatusPresenca = 'presente' | 'ausente';
export interface Atividade { id: string; nome: string; ativo: boolean; }
export interface Presenca { id: string; pessoaId: string; atividadeId: string; atividadeNome?: string; data: string; status: StatusPresenca; criadoPor: string; atualizadoEm?: unknown; }
