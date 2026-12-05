import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CadastroPessoaComponent } from './cadastro-pessoa/cadastro-pessoa.component';
import { LoginComponent } from './auth/login.component';
import { AuthService } from './auth/auth.service';
import { ChamadaComponent } from './chamada/chamada.component';

@Component({selector:'ep-root',standalone:true,imports:[CommonModule,CadastroPessoaComponent,LoginComponent,ChamadaComponent],templateUrl:'./app.component.html',styleUrl:'./app.component.css'})
export class AppComponent {
  private readonly auth=inject(AuthService); readonly usuario$=this.auth.usuario$;
  telaAtual:'inicio'|'cadastro'|'chamada'='inicio';
  abrirCadastro():void{this.telaAtual='cadastro';} abrirChamada():void{this.telaAtual='chamada';} voltarInicio():void{this.telaAtual='inicio';}
  async sair():Promise<void>{this.telaAtual='inicio';await this.auth.sair();}
}
