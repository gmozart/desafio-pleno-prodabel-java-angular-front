import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuariosService, UsuarioDTO, BairroDTO } from '../../../services/usuarios.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-cadastro-usuario',
  templateUrl: './cadastro-usuario.component.html',
  styleUrls: ['./cadastro-usuario.component.scss']
})
export class CadastroUsuarioComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private usuariosService: UsuariosService,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      bairro: this.fb.group({
        nome: ['', Validators.required],
        cidade: ['', Validators.required],
        estado: ['', Validators.required],
        cep: ['', [Validators.required, Validators.pattern('\\d{5}-\\d{3}')]]
      })
    });
  }

  salvar() {
    if (!this.authService.isFuncionario() && !this.authService.isGerente()) {
      alert('Você não tem permissão para cadastrar usuários.');
      return;
    }

    const usuario: UsuarioDTO = this.form.value;
    this.usuariosService.criar(usuario).subscribe(() => {
      alert('Usuário cadastrado com sucesso!');
      this.form.reset();
    });
  }
}
