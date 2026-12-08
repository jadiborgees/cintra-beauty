import { Component } from '@angular/core';

import { Marcas } from '../../components/marcas/marcas';
import { Catalogo } from '../../components/catalogo/catalogo';
import { ComoComprar } from '../../components/como-comprar/como-comprar';
import { Footer } from '../../components/footer/footer';
import { Banners } from '../../components/banners/banners';

@Component({
  selector: 'app-home',
  imports: [
    Marcas,
    Catalogo,
    ComoComprar,
    Footer,
    Banners
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}