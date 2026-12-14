import {
  Component,
  OnDestroy,
  OnInit,
  signal
} from '@angular/core';

export interface Banner {
  tema: 'sabah' | 'presenca' | 'khamrah' | 'vanilla' | 'fakhar' | 'promocao' | 'decants' | 'natal' | 'importados' | 'infantil' | 'consultora';
  chamada: string;
  titulo: string;
  texto: string;
  destaque?: string;
  detalhe?: string;
  selo?: { topo: string; valor: string; base: string };
  editorial?: { marca: string; nome: string; sobrenome: string; notas: string; familia: string };
  /** vídeo no lugar da foto: um horizontal (computador) e um quadrado (celular) */
  video?: { web: string; celular: string; capaWeb: string; capaCelular: string };
  botao: string;
  link: string;
  externo?: boolean;
  imagens: string[];
}

@Component({
  selector: 'app-banners',
  imports: [],
  templateUrl: './banners.html',
  styleUrl: './banners.css'
})
export class Banners implements OnInit, OnDestroy {

  /* ========================================
     SLIDES (edite textos e imagens aqui)
  ======================================== */

  /* celular: usa o vídeo quadrado; computador: o horizontal */
  readonly celular = typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches;

  /* quem pede menos movimento vê só a imagem parada */
  readonly semMovimento = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  readonly banners: Banner[] = [
    {
      tema: 'sabah',
      editorial: {
        marca: 'Al Wataniah',
        nome: 'Sabah',
        sobrenome: 'Al Ward',
        notas: 'Tangerina · Cacau · Baunilha',
        familia: 'Oriental floral — para a noite'
      },
      chamada: 'Al Wataniah',
      titulo: 'Sabah Al Ward',
      texto: '',
      botao: 'Descobrir',
      link: '#catalogo',
      imagens: ['/sabah-al-ward-web.jpg'],
      video: {
        web: '/sabah-al-ward-web.mp4',
        celular: '/sabah-al-ward-celular.mp4',
        capaWeb: '/sabah-al-ward-web.jpg',
        capaCelular: '/sabah-al-ward-celular.jpg'
      }
    },

    {
      tema: 'presenca',
      editorial: {
        marca: 'Lattafa',
        nome: 'Asad',
        sobrenome: 'Bourbon',
        notas: 'Ameixa mirabela · Cacau · Baunilha bourbon',
        familia: 'Oriental especiado — para a noite'
      },
      chamada: 'Elegance Cintra Beauty',
      titulo: 'Presença\nque fica.',
      texto: 'Fragrâncias marcantes para deixar',
      destaque: 'sua presença inesquecível',
      detalhe: 'Encontre o perfume que combina com você',
      botao: 'Descobrir',
      link: '#catalogo',
      imagens: ['/banner-asad-bourbon-2.jpg']
    },

    {
      tema: 'khamrah',
      editorial: {
        marca: 'Lattafa',
        nome: 'Khamrah',
        sobrenome: 'Qahwa',
        notas: 'Canela · Pralinê · Café árabe',
        familia: 'Oriental gourmand — unissex'
      },
      chamada: 'Lattafa',
      titulo: 'Khamrah Qahwa',
      texto: '',
      botao: 'Descobrir',
      link: '#catalogo',
      imagens: ['/khamrah-qahwa.jpg']
    },

    {
      tema: 'vanilla',
      editorial: {
        marca: 'Maison Asrar',
        nome: 'Vanilla',
        sobrenome: 'Voyage',
        notas: 'Caramelo · Mel · Baunilha',
        familia: 'Oriental baunilha — unissex'
      },
      chamada: 'Maison Asrar',
      titulo: 'Vanilla Voyage',
      texto: '',
      botao: 'Descobrir',
      link: '#catalogo',
      imagens: ['/vanilla-voyage.jpg']
    },

    {
      tema: 'fakhar',
      editorial: {
        marca: 'Lattafa',
        nome: 'Fakhar',
        sobrenome: 'Rose',
        notas: 'Lírio · Tuberosa · Baunilha',
        familia: 'Floral feminino — para o dia'
      },
      chamada: 'Lattafa',
      titulo: 'Fakhar Rose',
      texto: '',
      botao: 'Descobrir',
      link: '#catalogo',
      imagens: ['/fakhar-rose.jpg']
    }
  ];

  /* Banners guardados para usar depois: para voltar a mostrar,
     mova o item desejado para a lista "banners" acima. */
  readonly bannersGuardados: Banner[] = [
    {
      tema: 'promocao',
      chamada: 'Linha Thoq Al Hawamer',
      titulo: 'PROMOÇÃO',
      selo: { topo: 'Atacado', valor: 'R$ 120', base: 'a partir de 6 un.' },
      texto: 'Unidade por R$ 170',
      destaque: 'com entrega grátis em São Paulo',
      detalhe: 'Atacado: a partir de 6 unidades, R$ 120 cada',
      botao: 'Quero aproveitar',
      link:
        'https://wa.me/5515988239922?text=' +
        encodeURIComponent('Olá! Vi no site a promoção da linha Thoq Al Hawamer e quero saber mais.'),
      externo: true,
      imagens: ['/banner-promocao-thoq.jpg']
    },
    {
      tema: 'decants',
      chamada: 'Decants 100% originais',
      titulo: 'Experimente antes',
      texto: 'Conheça o perfume na pele',
      destaque: 'antes de levar o frasco completo',
      detalhe: 'Envio pelos Correios, Uber Entregas ou retirada no Brás',
      botao: 'Pedir decant',
      link:
        'https://wa.me/5515988239922?text=' +
        encodeURIComponent('Olá! Quero saber sobre os decants de perfume.'),
      externo: true,
      imagens: ['/banner-decants.jpg']
    },
    {
      tema: 'natal',
      chamada: 'Especial',
      titulo: 'NATAL',
      selo: { topo: 'Até', valor: '10x', base: 'sem juros' },
      texto: 'Presentes que ficam',
      destaque: 'na memória de quem você ama',
      botao: 'Ver presentes',
      link: '#catalogo',
      imagens: ['/coco-mademoiselle-chanel.png', '/bleu-de-chanel.png']
    },
    {
      tema: 'importados',
      chamada: 'Exclusividade',
      titulo: 'Importados',
      selo: { topo: '100%', valor: 'Originais', base: 'garantia' },
      texto: 'Perfumes para você que',
      destaque: 'valoriza exclusividade',
      botao: 'Conhecer',
      link: '#catalogo',
      imagens: ['/perfumes-hero.png']
    },
    {
      tema: 'infantil',
      chamada: 'Linha kids',
      titulo: 'Pequenos encantos',
      texto: 'Fragrâncias suaves',
      destaque: 'para os pequenos',
      botao: 'Ver infantis',
      link: '#catalogo',
      imagens: ['/tous-kids-girl.png', '/bvlgari-petits-et-mamans.png']
    },
    {
      tema: 'consultora',
      chamada: 'Atendimento',
      titulo: 'Fale com a consultora',
      texto: 'A gente te ajuda a',
      destaque: 'escolher a fragrância ideal',
      botao: 'Chamar no WhatsApp',
      link:
        'https://wa.me/5515988239922?text=' +
        encodeURIComponent('Olá! Quero ajuda para escolher um perfume.'),
      externo: true,
      imagens: ['/good-girl-carolina-herrera.png', '/sauvage-dior.png']
    }
  ];

  readonly atual =
    signal(0);

  private timer?: ReturnType<typeof setTimeout>;

  /* velocidade do vídeo (1 = normal; 0.6 = mais devagar) */
  private readonly velocidadeVideo = 0.6;

  private toqueInicioX = 0;

  /* ========================================
     CICLO
  ======================================== */

  ngOnInit(): void {
    this.iniciar();
  }

  ngOnDestroy(): void {
    this.parar();
  }

  iniciar(): void {
    this.parar();

    /* não troca sozinho para quem pediu "reduzir movimento" */
    if (this.banners.length < 2 || this.semMovimento) {
      return;
    }

    /* no banner com vídeo, quem passa para o próximo é o fim do vídeo */
    if (this.banners[this.atual()].video) {
      return;
    }

    this.timer = setTimeout(
      () => this.proximo(),
      6000
    );
  }

  parar(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  /* ========================================
     VÍDEO
  ======================================== */

  /** deixa o vídeo mais lento assim que ele carrega */
  ajustarVideo(event: Event): void {
    const video = event.target as HTMLVideoElement;
    video.defaultPlaybackRate = this.velocidadeVideo;
    video.playbackRate = this.velocidadeVideo;
  }

  /** o vídeo terminou: vai para o próximo banner */
  videoTerminou(): void {
    if (!this.semMovimento) {
      this.proximo();
    }
  }

  /** começa o vídeo do zero quando o banner dele aparece e pausa quando sai */
  private controlarVideo(): void {
    if (typeof document === 'undefined') {
      return;
    }

    const video = document.querySelector<HTMLVideoElement>('.ed__video');
    if (!video) {
      return;
    }

    const visivel = !!this.banners[this.atual()].video;

    if (visivel && !this.semMovimento) {
      video.currentTime = 0;
      video.playbackRate = this.velocidadeVideo;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  /* ========================================
     NAVEGAÇÃO
  ======================================== */

  irPara(
    indice: number
  ): void {

    const total =
      this.banners.length;

    this.atual.set(
      (indice + total) % total
    );

    this.controlarVideo();

    this.iniciar();
  }

  proximo(
    reiniciar = true
  ): void {

    const total =
      this.banners.length;

    this.atual.update(
      i => (i + 1) % total
    );

    this.controlarVideo();

    if (reiniciar) {
      this.iniciar();
    }
  }

  anterior(): void {
    this.irPara(
      this.atual() - 1
    );
  }

  /* ========================================
     ARRASTAR NO CELULAR
  ======================================== */

  toqueInicio(
    event: TouchEvent
  ): void {
    this.toqueInicioX =
      event.touches[0].clientX;
  }

  toqueFim(
    event: TouchEvent
  ): void {

    const diferenca =
      event.changedTouches[0].clientX -
      this.toqueInicioX;

    if (Math.abs(diferenca) < 40) {
      return;
    }

    if (diferenca < 0) {
      this.proximo();
    } else {
      this.anterior();
    }
  }
}
