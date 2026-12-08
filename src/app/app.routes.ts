import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Favoritos } from './pages/favoritos/favoritos';
import { Privacidade } from './pages/privacidade/privacidade';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'favoritos',
    component: Favoritos
  },
  {
    path: 'privacidade',
    component: Privacidade,
    title: 'Privacidade e Termos | Elegance Cintra Beauty'
  },
  {
    path: '**',
    redirectTo: ''
  }
];