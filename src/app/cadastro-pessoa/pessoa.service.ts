import { Injectable, inject } from '@angular/core';
import { Firestore, addDoc, collection, getDocs, query, where } from '@angular/fire/firestore';
import { Pessoa } from './pessoa.model';

@Injectable({ providedIn: 'root' })
export class PessoaService {
  private readonly db = inject(Firestore);
  async cadastrar(nome: string, dataNascimento: string): Promise<Pessoa> {
    const payload = { nome: nome.trim(), dataNascimento, ativo: true, criadaEm: new Date() };
    const ref = await addDoc(collection(this.db, 'pessoas'), payload);
    return { id: ref.id, ...payload };
  }
  async listarAtivas(): Promise<Pessoa[]> {
    const snap = await getDocs(query(collection(this.db, 'pessoas'), where('ativo', '==', true)));
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Pessoa)).sort((a,b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }
}
