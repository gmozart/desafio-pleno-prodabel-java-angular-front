import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SolicitacoesService, SolicitacaoDTO, BairroDTO } from '../../../services/solicitacoes.service';

@Component({
  selector: 'app-cadastro-solicitacoes',
  templateUrl: './cadastro-solicitacoes.component.html',
  styleUrls: ['./cadastro-solicitacoes.component.scss'],
})
export class CadastroSolicitacoesComponent implements OnInit {
  cadastroForm!: FormGroup;
  bairros: BairroDTO[] = []; // Você pode popular via serviço se quiser

  constructor(
    private fb: FormBuilder,
    private solicitacoesService: SolicitacoesService
  ) {}

  ngOnInit(): void {
    this.cadastroForm = this.fb.group({
      descricao: ['', [Validators.required, Validators.minLength(5)]],
      usuarioId: [null, Validators.required],
      funcionarioId: [null],
      bairro: this.fb.group({
        nome: ['', Validators.required],
        cidade: ['', Validators.required],
        estado: ['', Validators.required],
        cep: ['', [Validators.required, Validators.pattern('\\d{5}-\\d{3}')]],
      }),
      status: ['ABERTA', Validators.required],
    });

    // Se tiver serviço de bairros, pode carregar aqui
    // this.carregarBairros();
  }

  submit(): void {
    if (this.cadastroForm.invalid) {
      this.cadastroForm.markAllAsTouched();
      return;
    }

    const novaSolicitacao: SolicitacaoDTO = this.cadastroForm.value;

    this.solicitacoesService.criar(novaSolicitacao).subscribe({
      next: (res) => {
        alert('Solicitação criada com sucesso!');
        this.cadastroForm.reset({
          status: 'ABERTA'
        });
      },
      error: (err) => console.error('Erro ao criar solicitação', err),
    });
  }
}
