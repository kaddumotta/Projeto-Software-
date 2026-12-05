import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { PessoaService } from './pessoa.service';

@Component({
  selector: 'ep-cadastro-pessoa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastro-pessoa.component.html',
  styleUrl: './cadastro-pessoa.component.css'
})
export class CadastroPessoaComponent {
  @Output() readonly voltar = new EventEmitter<void>();

  readonly hoje = this.dataLocalHoje();
  mensagemSucesso = '';
  mensagemErro = '';

  readonly formulario = new FormGroup({
    nome: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, this.nomeComConteudo, Validators.maxLength(100)]
    }),
    dataNascimento: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, this.dataNaoFutura]
    })
  });

  constructor(private readonly pessoaService: PessoaService) {}

  get nome() { return this.formulario.controls.nome; }
  get dataNascimento() { return this.formulario.controls.dataNascimento; }

  salvar(): void {
    this.mensagemSucesso = '';
    this.mensagemErro = '';

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.mensagemErro = 'Revise os campos destacados antes de continuar.';
      return;
    }

    const { nome, dataNascimento } = this.formulario.getRawValue();
    this.pessoaService.cadastrar(nome, dataNascimento);
    this.mensagemSucesso = `Cadastro de ${nome.trim()} concluído nesta sessão. Os dados ainda não são gravados permanentemente.`;
    this.formulario.reset({ nome: '', dataNascimento: '' });
  }

  cancelar(): void {
    this.formulario.reset({ nome: '', dataNascimento: '' });
    this.mensagemErro = '';
    this.mensagemSucesso = '';
    this.voltar.emit();
  }

  private nomeComConteudo(control: AbstractControl): ValidationErrors | null {
    if (typeof control.value !== 'string' || control.value.length === 0) return null;
    return control.value.trim().length > 0 ? null : { somenteEspacos: true };
  }

  private dataNaoFutura(control: AbstractControl): ValidationErrors | null {
    const valor = control.value;
    if (!valor) return null;
    const agora = new Date();
    const hoje = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
    return valor <= hoje ? null : { dataFutura: true };
  }

  private dataLocalHoje(): string {
    const agora = new Date();
    return `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
  }
}
