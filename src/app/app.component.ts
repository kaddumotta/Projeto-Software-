import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CadastroPessoaComponent } from './cadastro-pessoa/cadastro-pessoa.component';
import { LoginComponent } from './auth/login.component';
import { AuthService } from './auth/auth.service';

@Component({ selector: 'ep-root', standalone: true, imports: [CommonModule, CadastroPessoaComponent, LoginComponent], templateUrl: './app.component.html', styleUrl: './app.component.css' })
export class AppComponent {
  private readonly auth = inject(AuthService);
  readonly usuario$ = this.auth.usuario$;
  telaAtual: 'inicio' | 'cadastro' = 'inicio';
  abrirCadastro(): void { this.telaAtual = 'cadastro'; }
  voltarInicio(): void { this.telaAtual = 'inicio'; }
  async sair(): Promise<void> { this.telaAtual = 'inicio'; await this.auth.sair(); }
}
