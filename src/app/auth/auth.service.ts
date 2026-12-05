import { Injectable, inject } from '@angular/core';
import { Auth, authState, signInWithEmailAndPassword, signOut, User } from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth = inject(Auth);
  readonly usuario$: Observable<User | null> = authState(this.auth);

  async entrar(email: string, senha: string): Promise<void> {
    if (!environment.firebaseConfigured) throw new Error('CONFIGURACAO_FIREBASE');
    await signInWithEmailAndPassword(this.auth, email.trim(), senha);
  }

  async sair(): Promise<void> { await signOut(this.auth); }
}
