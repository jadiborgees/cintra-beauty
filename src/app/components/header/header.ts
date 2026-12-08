import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { Assistente } from '../assistente/assistente';

import { CarrinhoService } from '../../services/carrinho';
import { FavoritosService } from '../../services/favoritos';
import { ProdutoService } from '../../services/produto';
import { NavegacaoCatalogoService } from '../../services/navegacao-catalogo';

export interface CategoriaTopo {
  rotulo: string;
  genero?: string;
  destaque?: string;
  ancora?: string;
  link?: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, Assistente],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  private readonly carrinhoService =
    inject(CarrinhoService);

  private readonly favoritosService =
    inject(FavoritosService);

  private readonly produtoService =
    inject(ProdutoService);

  private readonly navegacaoCatalogo =
    inject(NavegacaoCatalogoService);

  /* ========================================
     BARRA DE CATEGORIAS
  ======================================== */

  readonly categorias: CategoriaTopo[] = [
    { rotulo: 'Novidades', destaque: 'novidades' },
    { rotulo: 'Mais vendidos', destaque: 'mais-vendidos' },
    { rotulo: 'Presentes de Natal' },
    { rotulo: 'Feminino', genero: 'Feminino' },
    { rotulo: 'Masculino', genero: 'Masculino' },
    { rotulo: 'Unissex', genero: 'Unissex' },
    { rotulo: 'Infantil', genero: 'Infantil' },
    { rotulo: 'Marcas', ancora: '#marcas' },
    { rotulo: 'Como comprar', ancora: '#como-comprar' },
    {
      rotulo: 'Fale com a consultora',
      link: 'https://wa.me/5515988239922?text=' +
        encodeURIComponent('Olá! Quero ajuda para escolher um perfume.')
    }
  ];

  abrirCategoria(
    categoria: CategoriaTopo
  ): void {

    this.fecharMenu();

    if (categoria.link) {
      window.open(categoria.link, '_blank', 'noopener');
      return;
    }

    if (categoria.ancora) {
      document
        .querySelector(categoria.ancora)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    this.navegacaoCatalogo.pedir(
      categoria.genero ?? '',
      categoria.destaque ?? ''
    );

    setTimeout(() => {
      document
        .querySelector('#catalogo')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  rolarCategorias(
    lista: HTMLElement,
    direcao: number
  ): void {
    lista.scrollBy({
      left: direcao * 240,
      behavior: 'smooth'
    });
  }

  /* ========================================
     CONTADORES
  ======================================== */

  readonly quantidadeCarrinho =
    this.carrinhoService.quantidadeTotal;

  readonly quantidadeFavoritos =
    this.favoritosService.quantidade;

  /* ========================================
     MENU MOBILE
  ======================================== */

  readonly menuAberto =
    signal(false);

  /* ========================================
     ASSISTENTE
  ======================================== */

  readonly assistenteAberta =
    signal(false);

  /* ========================================
     ACESSIBILIDADE
  ======================================== */

  readonly acessibilidadeAberta =
    signal(false);

  readonly tamanhoTexto =
    signal(this.lerPreferencia('cb-texto', 100));

  readonly altoContraste =
    signal(this.lerPreferencia('cb-contraste', 0) === 1);

  private readonly iniciarAcessibilidade =
    setTimeout(() => this.aplicarAcessibilidade());

  alternarAcessibilidade(): void {
    this.acessibilidadeAberta.update(v => !v);
    this.fecharMenu();
  }

  mudarTexto(
    passo: number
  ): void {
    this.tamanhoTexto.update(v => Math.min(130, Math.max(90, v + passo)));
    this.aplicarAcessibilidade();
  }

  alternarContraste(): void {
    this.altoContraste.update(v => !v);
    this.aplicarAcessibilidade();
  }

  /* idioma: usa o Google Tradutor (pt = original) */
  readonly idioma =
    signal(this.lerIdioma());

  trocarIdioma(
    codigo: 'pt' | 'en' | 'es'
  ): void {

    if (codigo === this.idioma()) {
      return;
    }

    const expira =
      codigo === 'pt'
        ? 'expires=Thu, 01 Jan 1970 00:00:00 GMT;'
        : '';

    const valor =
      codigo === 'pt' ? '' : '/pt/' + codigo;

    document.cookie = `googtrans=${valor};${expira}path=/`;
    document.cookie = `googtrans=${valor};${expira}path=/;domain=${location.hostname}`;

    location.reload();
  }

  private lerIdioma(): 'pt' | 'en' | 'es' {
    const m = document.cookie.match(/googtrans=\/pt\/(en|es)/);
    return (m?.[1] as 'en' | 'es') ?? 'pt';
  }

  abrirLibras(): void {
    this.acessibilidadeAberta.set(false);
    document
      .querySelector<HTMLElement>('[vw-access-button]')
      ?.click();
  }

  restaurarAcessibilidade(): void {
    this.tamanhoTexto.set(100);
    this.altoContraste.set(false);
    this.aplicarAcessibilidade();
  }

  private aplicarAcessibilidade(): void {
    const html = document.documentElement;

    html.style.fontSize = this.tamanhoTexto() + '%';
    html.classList.toggle('alto-contraste', this.altoContraste());

    try {
      localStorage.setItem('cb-texto', String(this.tamanhoTexto()));
      localStorage.setItem('cb-contraste', this.altoContraste() ? '1' : '0');
    } catch {
      /* navegador sem armazenamento: só não lembra a escolha */
    }
  }

  private lerPreferencia(
    chave: string,
    padrao: number
  ): number {
    try {
      const valor = Number(localStorage.getItem(chave));
      return valor || padrao;
    } catch {
      return padrao;
    }
  }

  abrirAssistente(): void {
    this.fecharMenu();
    this.buscaFocada.set(false);
    this.assistenteAberta.set(true);
  }

  /* ========================================
     PESQUISA MOBILE
  ======================================== */

  readonly buscaMobileAberta =
    signal(false);

  /* ========================================
     PESQUISA
  ======================================== */

  readonly termoBusca =
    signal('');

  readonly buscaFocada =
    signal(false);

  /* ========================================
     SUGESTÕES
  ======================================== */

  readonly sugestoes = computed(() => {

    const termo =
      this.termoBusca()
        .trim()
        .toLowerCase();

    if (termo.length < 2) {
      return [];
    }

    return this.produtoService
      .produtos()
      .filter(produto => {

        const nome =
          produto.nome.toLowerCase();

        const marca =
          produto.marca.toLowerCase();

        return (
          nome.includes(termo) ||
          marca.includes(termo)
        );
      })
      .slice(0, 5);
  });

  readonly mostrarSugestoes = computed(() => {
    return (
      this.buscaFocada() &&
      this.sugestoes().length > 0
    );
  });

  /* ========================================
     CARRINHO
  ======================================== */

  abrirCarrinho(): void {
    this.buscaMobileAberta.set(false);
    this.buscaFocada.set(false);

    this.carrinhoService.abrir();
  }

  /* ========================================
     MENU
  ======================================== */

  alternarMenu(): void {

    const abrir =
      !this.menuAberto();

    this.menuAberto.set(abrir);

    if (abrir) {
      this.buscaMobileAberta.set(false);
      this.buscaFocada.set(false);
    }
  }

  fecharMenu(): void {
    this.menuAberto.set(false);
  }

  /* ========================================
     BUSCA MOBILE
  ======================================== */

  alternarBuscaMobile(): void {

    const abrir =
      !this.buscaMobileAberta();

    this.buscaMobileAberta.set(abrir);

    this.menuAberto.set(false);

    if (!abrir) {
      this.buscaFocada.set(false);
    }
  }

  fecharBuscaMobile(): void {
    this.buscaMobileAberta.set(false);
    this.buscaFocada.set(false);
  }

  /* ========================================
     DIGITAÇÃO
  ======================================== */

  atualizarBusca(
    event: Event
  ): void {

    const input =
      event.target as HTMLInputElement;

    this.termoBusca.set(
      input.value
    );

    this.buscaFocada.set(true);
  }

  /* ========================================
     FOCO
  ======================================== */

  abrirSugestoes(): void {
    this.buscaFocada.set(true);
  }

  fecharSugestoes(): void {

    setTimeout(() => {
      this.buscaFocada.set(false);
    }, 250);
  }

  /* ========================================
     ESCOLHER SUGESTÃO
  ======================================== */

  selecionarSugestao(
    nomeProduto: string
  ): void {

    this.termoBusca.set(
      nomeProduto
    );

    this.buscaFocada.set(false);

    this.buscaMobileAberta.set(false);

    this.aplicarBuscaNoCatalogo(
      nomeProduto
    );
  }

  /* ========================================
     BUSCAR
  ======================================== */

  buscarNoCatalogo(
    event: Event
  ): void {

    event.preventDefault();

    const termo =
      this.termoBusca().trim();

    this.buscaFocada.set(false);

    this.buscaMobileAberta.set(false);

    this.aplicarBuscaNoCatalogo(
      termo
    );
  }

  /* ========================================
     APLICAR NO CATÁLOGO
  ======================================== */

  private aplicarBuscaNoCatalogo(
    termo: string
  ): void {

    const campoBuscaCatalogo =
      document.querySelector<HTMLInputElement>(
        '#busca'
      );

    const catalogo =
      document.querySelector<HTMLElement>(
        '#catalogo'
      );

    if (campoBuscaCatalogo) {

      campoBuscaCatalogo.value =
        termo;

      campoBuscaCatalogo.dispatchEvent(
        new Event(
          'input',
          {
            bubbles: true
          }
        )
      );
    }

    this.fecharMenu();

    setTimeout(() => {

      catalogo?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }, 50);
  }
}