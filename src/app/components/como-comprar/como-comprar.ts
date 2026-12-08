import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  inject,
  signal
} from '@angular/core';

import { CarrinhoService } from '../../services/carrinho';
import { NavegacaoCatalogoService } from '../../services/navegacao-catalogo';

interface Passo {
  icone: string;
  curto: string;
  titulo: string;
  texto: string;
  botao: string;
  acao: 'catalogo' | 'carrinho' | 'whatsapp' | 'novidades';
}

@Component({
  selector: 'app-como-comprar',
  imports: [],
  templateUrl: './como-comprar.html',
  styleUrl: './como-comprar.css'
})
export class ComoComprar implements AfterViewInit, OnDestroy {

  private readonly carrinho =
    inject(CarrinhoService);

  private readonly navegacao =
    inject(NavegacaoCatalogoService);

  private readonly elemento =
    inject(ElementRef<HTMLElement>);

  readonly passos: Passo[] = [
    {
      icone: 'bi-bag',
      curto: 'Escolha',
      titulo: 'Escolha seus perfumes',
      texto: 'Navegue pelo catálogo, filtre por gênero ou peça ajuda à assistente e adicione ao carrinho.',
      botao: 'Ver perfumes',
      acao: 'catalogo'
    },
    {
      icone: 'bi-geo-alt',
      curto: 'Informe o CEP',
      titulo: 'Informe seu CEP',
      texto: 'No carrinho, digite o CEP: o endereço aparece sozinho e você vê as opções de entrega.',
      botao: 'Abrir carrinho',
      acao: 'carrinho'
    },
    {
      icone: 'bi-whatsapp',
      curto: 'Finalize',
      titulo: 'Finalize pelo WhatsApp',
      texto: 'O pedido vai pronto para a consultora. Você só paga depois de confirmar tudo com ela.',
      botao: 'Falar agora',
      acao: 'whatsapp'
    },
    {
      icone: 'bi-gift',
      curto: 'Receba',
      titulo: 'Receba em casa',
      texto: 'Embalado com carinho, com opção de presente. Perfumes 100% originais.',
      botao: 'Ver novidades',
      acao: 'novidades'
    }
  ];

  readonly ativo =
    signal(0);

  /* muda a cada troca para reiniciar a animação do quadro */
  readonly versao =
    signal(0);

  readonly visivel =
    signal(false);

  readonly manual =
    signal(false);

  private timer?: ReturnType<typeof setInterval>;

  private observador?: IntersectionObserver;

  private readonly semMovimento =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  ngAfterViewInit(): void {

    if (!('IntersectionObserver' in window)) {
      this.visivel.set(true);
      return;
    }

    /* anima quando a pessoa rola até a seção */
    this.observador = new IntersectionObserver(entradas => {

      const dentro =
        entradas.some(e => e.isIntersecting);

      if (dentro && !this.visivel()) {
        this.visivel.set(true);
        this.iniciar();
      }

      if (!dentro) {
        this.parar();
      } else if (!this.manual()) {
        this.iniciar();
      }

    }, { threshold: 0.35 });

    this.observador.observe(this.elemento.nativeElement);
  }

  ngOnDestroy(): void {
    this.parar();
    this.observador?.disconnect();
  }

  private iniciar(): void {

    this.parar();

    if (this.semMovimento || this.manual()) {
      return;
    }

    this.timer = setInterval(() => {
      this.mostrar((this.ativo() + 1) % this.passos.length);
    }, 4000);
  }

  private parar(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  private mostrar(
    indice: number
  ): void {
    this.ativo.set(indice);
    this.versao.update(v => v + 1);
  }

  escolher(
    indice: number
  ): void {
    this.manual.set(true);
    this.parar();
    this.mostrar(indice);
  }

  progresso(): number {
    return (this.ativo() / (this.passos.length - 1)) * 100;
  }

  agir(
    passo: Passo
  ): void {

    switch (passo.acao) {

      case 'carrinho':
        this.carrinho.abrir();
        return;

      case 'whatsapp':
        window.open(
          'https://wa.me/5515988239922?text=' +
            encodeURIComponent('Olá! Quero ajuda para fazer meu pedido.'),
          '_blank',
          'noopener'
        );
        return;

      case 'novidades':
        this.navegacao.pedir('', 'novidades');
        break;
    }

    setTimeout(() => {
      document
        .querySelector('#catalogo')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }
}
