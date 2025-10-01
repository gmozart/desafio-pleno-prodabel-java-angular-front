import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface FuncionarioDTO {
  id?: number;
  nome: string;
  cargo: 'ATENDENTE' | 'SUPORTE' | 'GERENTE';
}

@Injectable({
  providedIn: 'root',
})
export class FuncionariosService {
  private baseUrl = 'http://localhost:8080/api/funcionarios';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<FuncionarioDTO[]> {
    return this.http.get<FuncionarioDTO[]>(this.baseUrl);
  }

  buscarPorId(id: number): Observable<FuncionarioDTO> {
    return this.http.get<FuncionarioDTO>(`${this.baseUrl}/${id}`);
  }

  criar(funcionario: FuncionarioDTO): Observable<FuncionarioDTO> {
    return this.http.post<FuncionarioDTO>(this.baseUrl, funcionario);
  }

  atualizar(id: number, funcionario: FuncionarioDTO): Observable<FuncionarioDTO> {
    return this.http.put<FuncionarioDTO>(`${this.baseUrl}/${id}`, funcionario);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
