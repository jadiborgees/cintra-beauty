import { Component } from '@angular/core';

@Component({
  selector: 'app-selos',
  imports: [],
  templateUrl: './selos.html',
  styleUrl: './selos.css'
})
export class Selos {

  readonly selos = [
    { icone: 'bi-patch-check', texto: '100% originais' },
    { icone: 'bi-credit-card', texto: 'Até 10x sem juros' },
    { icone: 'bi-truck', texto: 'Entrega rápida' },
    { icone: 'bi-gift', texto: 'Embalagem para presente' }
  ];
}
