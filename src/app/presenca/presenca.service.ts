import { Injectable, inject } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { Firestore, collection, doc, getDocs, query, where, writeBatch, serverTimestamp } from '@angular/fire/firestore';
import { Atividade, Presenca, StatusPresenca } from './presenca.model';
import { idDocumentoPresenca, statusValido } from '../core/domain-rules';

@Injectable({ providedIn: 'root' })
export class PresencaService {
  private readonly db = inject(Firestore); private readonly auth = inject(Auth);
  async listarAtividadesAtivas(): Promise<Atividade[]> {
    const s = await getDocs(query(collection(this.db, 'atividades'), where('ativo','==',true)));
    return s.docs.map(d => ({id:d.id, ...d.data()} as Atividade)).sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'));
  }
  async registrarChamada(atividadeId: string, atividadeNome: string, data: string, itens: {pessoaId:string;status:StatusPresenca}[]): Promise<void> {
    const uid = this.auth.currentUser?.uid; if (!uid) throw new Error('AUTH_REQUIRED');
    if (!atividadeId || !/^\d{4}-\d{2}-\d{2}$/.test(data) || itens.length === 0) throw new Error('INVALID_CALL');
    if (itens.length > 450) throw new Error('CALL_TOO_LARGE');
    const batch = writeBatch(this.db);
    for (const item of itens) {
      if (!item.pessoaId || !statusValido(item.status)) throw new Error('INVALID_ENTRY');
      const id = idDocumentoPresenca(item.pessoaId, atividadeId, data);
      batch.set(doc(this.db, 'presencas', id), {pessoaId:item.pessoaId, atividadeId, atividadeNome, data, status:item.status, criadoPor:uid, atualizadoEm:serverTimestamp()});
    }
    await batch.commit();
  }
  async listarPorPessoa(pessoaId: string): Promise<Presenca[]> {
  const snap = await getDocs(
    query(collection(this.db, 'presencas'), where('pessoaId', '==', pessoaId))
  );
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() } as Presenca))
    .sort((a, b) => (b.data ?? '').localeCompare(a.data ?? ''));
}
}
