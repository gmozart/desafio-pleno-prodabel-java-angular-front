// listagem-solicitacoes.component.ts
import { Component, OnInit } from '@angular/core';
import { SolicitacaoDTO } from '../../../services/solicitacoes.service';
import { SolicitacoesService } from '../../../services/solicitacoes.service';

@Component({
  selector: 'app-listagem-solicitacoes',
  templateUrl: './listagem-solicitacoes.component.html',
  styleUrls: ['./listagem-solicitacoes.component.scss'],
})
export class ListagemSolicitacoesComponent implements OnInit {
  solicitacoes: SolicitacaoDTO[] = [];

  constructor(private solicitacoesService: SolicitacoesService) {}

  ngOnInit(): void {
    this.carregarSolicitacoes();
  }

  carregarSolicitacoes(): void {
    this.solicitacoesService.listarTodos().subscribe({
      next: (dados) => (this.solicitacoes = dados),
      error: (err) => console.error('Erro ao carregar solicitações', err),
    });
  }

  editarSolicitacao(solicitacao: SolicitacaoDTO): void {
    // Aqui você pode navegar para a tela de edição ou abrir um modal
    console.log('Editar', solicitacao);
  }

  deletarSolicitacao(id: number): void {
    if (!confirm('Deseja realmente deletar esta solicitação?')) return;

    this.solicitacoesService.deletar(id).subscribe({
      next: () => {
        alert('Solicitação deletada com sucesso!');
        this.carregarSolicitacoes();
      },
      error: (err) => console.error('Erro ao deletar solicitação', err),
    });
  }
}
