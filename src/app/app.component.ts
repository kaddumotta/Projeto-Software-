import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CadastroPessoaComponent } from './cadastro-pessoa/cadastro-pessoa.component';

@Component({
  selector: 'ep-root',
  standalone: true,
  imports: [CommonModule, CadastroPessoaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  telaAtual: 'inicio' | 'cadastro' = 'inicio';

  abrirCadastro(): void {
    this.telaAtual = 'cadastro';
  }

  voltarInicio(): void {
    this.telaAtual = 'inicio';
  }
}
