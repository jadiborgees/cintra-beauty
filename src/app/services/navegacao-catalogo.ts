import { Injectable, signal } from '@angular/core';

export interface PedidoCatalogo {
  genero: string;
  destaque: string;
  vez: number;
}

/* Liga a barra de categorias do topo ao catálogo */
@Injectable({ providedIn: 'root' })
export class NavegacaoCatalogoService {

  readonly pedido =
    signal<PedidoCatalogo | null>(null);

  pedir(
    genero: string,
    destaque: string
  ): void {
    this.pedido.set({
      genero,
      destaque,
      vez: Date.now()
    });
  }
}
