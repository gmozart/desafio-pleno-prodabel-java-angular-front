import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-atribuicao',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './atribuicao.component.html',
  styleUrls: ['./atribuicao.component.scss']
})
export class AtribuicaoComponent {
  titulo = 'Atribuição de Solicitações';

  atribuicoes = [
    { solicitacao: 'Reparo em via pública', funcionario: 'João', status: 'Pendente' },
    { solicitacao: 'Iluminação pública', funcionario: 'Maria', status: 'Em andamento' }
  ];
}
