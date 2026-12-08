import { Component } from '@angular/core';

@Component({
  selector: 'app-instagram',
  imports: [],
  templateUrl: './instagram.html',
  styleUrl: './instagram.css'
})
export class Instagram {

  readonly link =
    'https://www.instagram.com/elegancecintrabeauty/';

  /* Troque pelas fotos dos posts do Instagram quando quiser */
  readonly fotos = [
    '/sauvage-dior.png',
    '/good-girl-carolina-herrera.png',
    '/bleu-de-chanel.png',
    '/la-vie-est-belle-lancome.png'
  ];
}
