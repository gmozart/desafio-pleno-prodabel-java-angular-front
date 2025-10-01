import { Component, OnInit } from '@angular/core';
import { FuncionariosService, FuncionarioDTO } from '../../../services/funcionarios.service';
import { UsuariosService, UsuarioDTO } from '../../../services/usuarios.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-listagem-usuarios',
  templateUrl: './listagem-usuarios.component.html',
  styleUrls: ['./listagem-usuarios.component.scss']
})
export class ListagemUsuariosComponent implements OnInit {
  usuarios: UsuarioDTO[] = [];
  funcionarios: FuncionarioDTO[] = [];

  constructor(
    private usuariosService: UsuariosService,
    private funcionariosService: FuncionariosService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadUsuarios();
    this.loadFuncionarios();
  }

  loadUsuarios() {
    this.usuariosService.listarTodos().subscribe(res => this.usuarios = res);
  }

  loadFuncionarios() {
    this.funcionariosService.listarTodos().subscribe(res => this.funcionarios = res);
  }

  podeEditar(): boolean {
    return this.authService.isGerente();
  }

  podeExcluir(): boolean {
    return this.authService.isGerente() || this.authService.isFuncionario();
  }

  editarUsuario(usuario: UsuarioDTO) {
    if (!this.podeEditar()) return;
    // lógica de edição
  }

  excluirUsuario(usuario: UsuarioDTO) {
    if (!this.podeExcluir()) return;
    if (confirm(`Deseja excluir ${usuario.nome}?`)) {
      this.usuariosService.deletar(usuario.id!).subscribe(() => this.loadUsuarios());
    }
  }

  editarFuncionario(funcionario: FuncionarioDTO) {
    if (!this.authService.isGerente()) return;
    // lógica de edição
  }

  excluirFuncionario(funcionario: FuncionarioDTO) {
    if (!this.authService.isGerente()) return;
    if (confirm(`Deseja excluir ${funcionario.nome}?`)) {
      this.funcionariosService.deletar(funcionario.id!).subscribe(() => this.loadFuncionarios());
    }
  }
}
