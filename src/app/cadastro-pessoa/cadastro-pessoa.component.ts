import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { PessoaService } from './pessoa.service';
import { dataNascimentoValida, normalizarNome } from '../core/domain-rules';

@Component({ selector: 'ep-cadastro-pessoa', standalone: true, imports: [CommonModule, ReactiveFormsModule], templateUrl: './cadastro-pessoa.component.html', styleUrl: './cadastro-pessoa.component.css' })
export class CadastroPessoaComponent {
  @Output() readonly voltar = new EventEmitter<void>();
  private readonly pessoaService = inject(PessoaService);
  readonly hoje = this.dataLocalHoje();
  mensagemSucesso = ''; mensagemErro = ''; salvando = false;
  readonly formulario = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: [Validators.required, this.nomeComConteudo, Validators.maxLength(100)] }),
    dataNascimento: new FormControl('', { nonNullable: true, validators: [Validators.required, this.dataNaoFutura] })
  });
  get nome() { return this.formulario.controls.nome; }
  get dataNascimento() { return this.formulario.controls.dataNascimento; }
  async salvar(): Promise<void> {
    this.mensagemSucesso = ''; this.mensagemErro = '';
    if (this.formulario.invalid) { this.formulario.markAllAsTouched(); this.mensagemErro = 'Revise os campos destacados antes de continuar.'; return; }
    const { nome, dataNascimento } = this.formulario.getRawValue(); this.salvando = true;
    try {
      await this.pessoaService.cadastrar(normalizarNome(nome), dataNascimento);
      this.mensagemSucesso = 'Cadastro salvo com sucesso.';
      this.formulario.reset({ nome: '', dataNascimento: '' });
    } catch {
      this.mensagemErro = 'Não foi possível salvar. Confira o acesso e tente novamente.';
    } finally { this.salvando = false; }
  }
  cancelar(): void { this.formulario.reset({ nome: '', dataNascimento: '' }); this.mensagemErro = ''; this.mensagemSucesso = ''; this.voltar.emit(); }
  private nomeComConteudo(control: AbstractControl): ValidationErrors | null { if (typeof control.value !== 'string' || control.value.length === 0) return null; return control.value.trim().length > 0 ? null : { somenteEspacos: true }; }
  private dataNaoFutura(control: AbstractControl): ValidationErrors | null { const v = control.value; if (!v) return null; return dataNascimentoValida(v, this.dataLocalHoje()) ? null : { dataFutura: true }; }
  private dataLocalHoje(): string { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
}
