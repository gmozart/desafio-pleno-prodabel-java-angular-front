// src/app/app.routes.ts
import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';

// Cadastro
import { CadastroUsuarioComponent } from './pages/cadastro/cadastro-usuario/cadastro-usuario.component';
import { CadastroFuncionarioComponent } from './pages/cadastro/cadastro-funcionario/cadastro-funcionario.component';

// Solicitações
import { ListagemSolicitacoesComponent } from './pages/solicitacoes/listagem-solicitacoes/listagem-solicitacoes.component';
import { CadastroSolicitacoesComponent } from './pages/solicitacoes/cadastro-solicitacoes/cadastro-solicitacoes.component';

// Atribuição
import { AtribuicaoComponent } from './pages/atribuicao/atribuicao.component';

// Métricas
import { MetricasComponent } from './pages/metricas/metricas/metricas.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'cadastro/usuario', component: CadastroUsuarioComponent },
  { path: 'cadastro/funcionario', component: CadastroFuncionarioComponent },
  { path: 'solicitacoes/listagem', component: ListagemSolicitacoesComponent },
  { path: 'solicitacoes/cadastro', component: CadastroSolicitacoesComponent },
  { path: 'atribuicao', component: AtribuicaoComponent },
  { path: 'metricas', component: MetricasComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
