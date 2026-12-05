import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pessoa } from '../cadastro-pessoa/pessoa.model';
import { PessoaService } from '../cadastro-pessoa/pessoa.service';
import { Presenca } from '../presenca/presenca.model';
import { PresencaService } from '../presenca/presenca.service';

@Component({
  selector: 'ep-historico',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historico.component.html',
  styleUrl: './historico.component.css',
})
export class HistoricoComponent implements OnInit {
  @Output() readonly voltar = new EventEmitter<void>();

  private readonly pessoasApi = inject(PessoaService);
  private readonly presencaApi = inject(PresencaService);

  pessoas: Pessoa[] = [];
  pessoaId = '';
  registros: Presenca[] = [];
  carregando = true;
  buscando = false;
  erro = '';

  async ngOnInit(): Promise<void> {
    try {
      this.pessoas = await this.pessoasApi.listarAtivas();
    } catch {
      this.erro = 'Não foi possível carregar a lista de pessoas.';
    } finally {
      this.carregando = false;
    }
  }

  async consultar(): Promise<void> {
    this.erro = '';
    this.registros = [];

    const idConsultado = this.pessoaId;
    if (!idConsultado) {
      return;
    }

    this.buscando = true;
    try {
      const resultado = await this.presencaApi.listarPorPessoa(idConsultado);
      // Descarta a resposta se o usuário já trocou de pessoa.
      if (idConsultado === this.pessoaId) {
        this.registros = resultado;
      }
    } catch {
      this.erro = 'Não foi possível consultar o histórico. Confira o acesso e tente novamente.';
    } finally {
      this.buscando = false;
    }
  }

  nomeAtividade(reg: Presenca): string {
    return reg.atividadeNome || reg.atividadeId;
  }
}