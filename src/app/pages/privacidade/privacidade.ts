import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacidade',
  imports: [RouterLink],
  templateUrl: './privacidade.html',
  styleUrl: './privacidade.css'
})
export class Privacidade {

  readonly atualizadoEm = 'dezembro de 2026';
}
