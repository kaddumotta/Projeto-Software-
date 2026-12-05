import { Injectable } from '@angular/core';
import { Pessoa } from './pessoa.model';

/**
 * Armazenamento temporário em memória para esta etapa incremental.
 * Os registros desaparecem ao recarregar a página; não usar com dados reais.
 */
@Injectable({ providedIn: 'root' })
export class PessoaService {
  private readonly pessoas: Pessoa[] = [];

  cadastrar(nome: string, dataNascimento: string): Pessoa {
    const pessoa: Pessoa = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      nome: nome.trim(),
      dataNascimento,
      ativo: true,
      criadaEm: new Date()
    };

    this.pessoas.push(pessoa);
    return pessoa;
  }

  listar(): readonly Pessoa[] {
    return [...this.pessoas];
  }
}
