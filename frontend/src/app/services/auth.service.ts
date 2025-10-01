import { Injectable } from '@angular/core';

export interface UsuarioLogado {
  id: number;
  nome: string;
  tipo: 'FUNCIONARIO' | 'GERENTE';
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private usuario: UsuarioLogado | null = null;

  setUsuarioLogado(usuario: UsuarioLogado) {
    this.usuario = usuario;
  }

  getUsuarioLogado(): UsuarioLogado | null {
    return this.usuario;
  }

  isGerente(): boolean {
    return this.usuario?.tipo === 'GERENTE';
  }

  isFuncionario(): boolean {
    return this.usuario?.tipo === 'FUNCIONARIO';
  }
}
