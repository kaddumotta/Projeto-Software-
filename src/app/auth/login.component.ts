import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'ep-login', standalone: true, imports: [CommonModule, ReactiveFormsModule],
  template: `
  <main class="login-shell">
    <section class="login-card" aria-labelledby="login-title">
      <span class="brand-mark" aria-hidden="true">EP</span>
      <p class="eyebrow">ACESSO DA EQUIPE</p><h1 id="login-title">Entrar no MVP</h1>
      <p class="intro">Use a conta de demonstração criada no Firebase Authentication.</p>
      <div class="notice" role="status" *ngIf="!configurado">Configure o Firebase conforme o README antes de entrar. Nenhum dado será enviado nesta configuração de exemplo.</div>
      <form [formGroup]="form" (ngSubmit)="entrar()" novalidate>
        <label for="email">E-mail</label><input id="email" type="email" autocomplete="username" formControlName="email" aria-describedby="email-help" />
        <small id="email-help">Conta da equipe previamente cadastrada.</small>
        <label for="senha">Senha</label><input id="senha" type="password" autocomplete="current-password" formControlName="senha" />
        <p class="error" role="alert" *ngIf="erro">{{ erro }}</p>
        <button class="primary" type="submit" [disabled]="form.invalid || carregando || !configurado">{{ carregando ? 'Entrando…' : 'Entrar' }}</button>
      </form>
      <p class="privacy">Não use contas ou dados pessoais reais para testes acadêmicos.</p>
    </section>
  </main>`,
  styles: [`:host{display:block}.login-shell{min-height:100vh;display:grid;place-items:center;padding:24px;background:#f7faf7}.login-card{width:min(100%,460px);padding:34px;border:1px solid #e0e8e2;border-radius:18px;background:#fff;box-shadow:0 12px 34px #173f3510}.brand-mark{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:#173f35;color:#fff;font-size:.8rem;font-weight:800}.eyebrow{margin:24px 0 8px;color:#3d725d;font-size:.72rem;font-weight:750;letter-spacing:.12em}h1{margin:0;color:#173f35;font-size:2rem;letter-spacing:-.04em}.intro{color:#52645a;line-height:1.55}.notice{margin:18px 0;padding:13px;border:1px solid #dec48c;border-radius:10px;background:#fff9e9;color:#58450f;line-height:1.5}form{display:grid;gap:9px;margin-top:24px}label{margin-top:9px;font-weight:700;color:#203b30}input{min-height:48px;padding:10px 12px;border:1px solid #9eaea4;border-radius:9px;font:inherit}small{color:#617067}.primary{min-height:48px;margin-top:14px;border:0;border-radius:10px;background:#173f35;color:white;font:inherit;font-weight:700;cursor:pointer}.primary:disabled{opacity:.55;cursor:not-allowed}.error{color:#932f2f}.privacy{margin:22px 0 0;color:#68766d;font-size:.82rem;line-height:1.5}:focus-visible{outline:3px solid #c37824;outline-offset:3px}@media(max-width:480px){.login-card{padding:24px}}`]
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  readonly configurado = environment.firebaseConfigured;
  carregando = false;
  erro = '';
  readonly form = new FormGroup({ email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }), senha: new FormControl('', { nonNullable: true, validators: [Validators.required] }) });
  async entrar(): Promise<void> {
    this.erro = ''; if (this.form.invalid) return; this.carregando = true;
    try { await this.auth.entrar(this.form.controls.email.value, this.form.controls.senha.value); }
    catch (e) { this.erro = this.mensagemErro(e); }
    finally { this.carregando = false; }
  }
  private mensagemErro(e: unknown): string {
    const code = typeof e === 'object' && e && 'code' in e ? String((e as {code: unknown}).code) : '';
    if (code.includes('invalid-credential') || code.includes('user-not-found') || code.includes('wrong-password')) return 'E-mail ou senha não conferem.';
    if (code.includes('too-many-requests')) return 'Muitas tentativas. Aguarde antes de tentar novamente.';
    return 'Não foi possível entrar. Confira a configuração e tente novamente.';
  }
}
