import { Component, OnInit } from '@angular/core';
import { FuncionariosService, FuncionarioDTO } from '../../../services/funcionarios.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-listagem-funcionarios',
  templateUrl: './listagem-funcionarios.component.html',
  styleUrls: ['./listagem-funcionarios.component.scss']
})
export class ListagemFuncionariosComponent implements OnInit {
  funcionarios: FuncionarioDTO[] = [];

  constructor(
    private funcionariosService: FuncionariosService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    this.listarFuncionarios();
  }

  listarFuncionarios() {
    this.funcionariosService.listarTodos().subscribe(res => this.funcionarios = res);
  }

  editarFuncionario(func: FuncionarioDTO) {
    // lógica para editar
    alert(`Editar ${func.nome}`);
  }

  deletarFuncionario(id: number) {
    if(confirm('Deseja realmente excluir este funcionário?')) {
      this.funcionariosService.deletar(id).subscribe(() => this.listarFuncionarios());
    }
  }
}
