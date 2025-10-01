import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AtendimentoPorBairroDTO {
  nome: string;
  cep: string;
  quantidade: number;
}

@Injectable({
  providedIn: 'root',
})
export class MetricasService {
  private baseUrl = 'http://localhost:8080/api/solicitacoes/metricas/atendimentos-por-bairro';

  constructor(private http: HttpClient) {}

  atendimentosPorBairro(): Observable<AtendimentoPorBairroDTO[]> {
    return this.http.get<AtendimentoPorBairroDTO[]>(this.baseUrl);
  }
}
