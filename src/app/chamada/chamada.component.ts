import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pessoa } from '../cadastro-pessoa/pessoa.model';
import { PessoaService } from '../cadastro-pessoa/pessoa.service';
import { Atividade, StatusPresenca } from '../presenca/presenca.model';
import { PresencaService } from '../presenca/presenca.service';

@Component({selector:'ep-chamada',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./chamada.component.html',styleUrl:'./chamada.component.css'})
export class ChamadaComponent implements OnInit {
  @Output() readonly voltar = new EventEmitter<void>();
  private readonly pessoasApi=inject(PessoaService); private readonly presencasApi=inject(PresencaService);
  pessoas:Pessoa[]=[]; atividades:Atividade[]=[]; atividadeId=''; data=this.hoje();
  status:Record<string,StatusPresenca|''>={}; carregando=true; salvando=false; erro=''; sucesso='';
  ngOnInit():void { void this.carregar(); }
  async carregar():Promise<void>{this.carregando=true;this.erro='';try{[this.pessoas,this.atividades]=await Promise.all([this.pessoasApi.listarAtivas(),this.presencasApi.listarAtividadesAtivas()]);}catch{this.erro='Não foi possível carregar pessoas e atividades. Confira a conexão e o acesso.';}finally{this.carregando=false;}}
  marcar(id:string,valor:StatusPresenca):void{this.status={...this.status,[id]:valor};this.sucesso='';}
  get pendentes():number{return this.pessoas.filter(p=>!this.status[p.id]).length;}
  async confirmar():Promise<void>{this.erro='';this.sucesso='';if(!this.atividadeId){this.erro='Selecione uma atividade.';return;}if(!this.data||this.data>this.hoje()){this.erro='Informe uma data válida, não posterior a hoje.';return;}if(!this.pessoas.length){this.erro='Cadastre ao menos uma pessoa ativa antes da chamada.';return;}if(this.pendentes){this.erro='Marque presente ou ausente para cada pessoa antes de confirmar.';return;}this.salvando=true;try{await this.presencasApi.registrarChamada(this.atividadeId,this.atividades.find(a=>a.id===this.atividadeId)?.nome ?? '',this.data,this.pessoas.map(p=>({pessoaId:p.id,status:this.status[p.id] as StatusPresenca})));this.sucesso=`Chamada confirmada. ${this.pessoas.length} registro(s) salvos.`;}catch{this.erro='Não foi possível salvar a chamada. Nenhum dado foi confirmado; verifique sua conexão e tente novamente.';}finally{this.salvando=false;}}
  cancelar():void{this.status={};this.erro='';this.sucesso='';this.voltar.emit();}
  hoje():string{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
}
