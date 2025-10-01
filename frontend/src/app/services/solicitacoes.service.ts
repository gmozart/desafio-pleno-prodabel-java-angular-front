import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BairroDTO } from './usuarios.service';
import { FuncionarioDTO } from './funcionarios.service';

export interface SolicitacaoDTO {
  id?: number;
  descricao: string;
  dataCriacao?: string;
  usuarioId: number;
  funcionarioId?: number;
  bairro: BairroDTO;
  status?: 'ABERTA' | 'FINALIZADA';
}

@Injectable({
  providedIn: 'root',
})
export class SolicitacoesService {
  private baseUrl = 'http://localhost:8080/api/solicitacoes';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<SolicitacaoDTO[]> {
    return this.http.get<SolicitacaoDTO[]>(this.baseUrl);
  }

  buscarPorId(id: number): Observable<SolicitacaoDTO> {
    return this.http.get<SolicitacaoDTO>(`${this.baseUrl}/${id}`);
  }

  criar(solicitacao: SolicitacaoDTO): Observable<SolicitacaoDTO> {
    return this.http.post<SolicitacaoDTO>(this.baseUrl, solicitacao);
  }

  atualizar(id: number, solicitacao: SolicitacaoDTO): Observable<SolicitacaoDTO> {
    return this.http.put<SolicitacaoDTO>(`${this.baseUrl}/${id}`, solicitacao);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Métricas
  atendimentosPorBairro(cep?: string): Observable<{ nome: string; cep: string; quantidade: number }[]> {
    const url = cep ? `${this.baseUrl}/metricas/atendimentos-por-bairro?cep=${cep}` : `${this.baseUrl}/metricas/atendimentos-por-bairro`;
    return this.http.get<{ nome: string; cep: string; quantidade: number }[]>(url);
  }
}
