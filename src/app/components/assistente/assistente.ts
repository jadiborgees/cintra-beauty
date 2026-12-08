import {
  Component,
  computed,
  inject,
  output,
  signal
} from '@angular/core';

import { CurrencyPipe } from '@angular/common';

import { ProdutoService } from '../../services/produto';
import { DetalhesProdutoService } from '../../services/detalhes-produto';
import { Produto } from '../../models/produto';

interface Opcao {
  rotulo: string;
  valor: string;
}

interface Pergunta {
  chave: 'genero' | 'estilo' | 'ocasiao' | 'orcamento';
  texto: string;
  opcoes: Opcao[];
}

interface Mensagem {
  autor: 'assistente' | 'cliente';
  texto: string;
}

@Component({
  selector: 'app-assistente',
  imports: [CurrencyPipe],
  templateUrl: './assistente.html',
  styleUrl: './assistente.css'
})
export class Assistente {

  private readonly produtoService =
    inject(ProdutoService);

  private readonly detalhes =
    inject(DetalhesProdutoService);

  readonly fechar =
    output<void>();

  readonly whatsapp =
    'https://wa.me/5515988239922?text=' +
    encodeURIComponent('Olá! Vim pela assistente do site e quero ajuda para escolher um perfume.');

  /* ========================================
     PERGUNTAS
  ======================================== */

  readonly perguntas: Pergunta[] = [
    {
      chave: 'genero',
      texto: 'Para quem é o perfume?',
      opcoes: [
        { rotulo: 'Para mim (feminino)', valor: 'Feminino' },
        { rotulo: 'Para mim (masculino)', valor: 'Masculino' },
        { rotulo: 'Unissex', valor: 'Unissex' },
        { rotulo: 'Para uma criança', valor: 'Infantil' },
        { rotulo: 'É presente, tanto faz', valor: '' }
      ]
    },
    {
      chave: 'estilo',
      texto: 'Que tipo de cheiro você gosta mais?',
      opcoes: [
        { rotulo: 'Doce', valor: 'Doce,Frutado,Oriental' },
        { rotulo: 'Floral', valor: 'Floral' },
        { rotulo: 'Amadeirado', valor: 'Amadeirado,Oriental' },
        { rotulo: 'Fresco / cítrico', valor: 'Cítrico,Fresco,Aromático' },
        { rotulo: 'Não sei dizer', valor: '' }
      ]
    },
    {
      chave: 'ocasiao',
      texto: 'Vai usar mais de dia ou à noite?',
      opcoes: [
        { rotulo: 'De dia', valor: 'Dia' },
        { rotulo: 'À noite', valor: 'Noite' },
        { rotulo: 'Nos dois', valor: '' }
      ]
    },
    {
      chave: 'orcamento',
      texto: 'Até quanto você quer investir?',
      opcoes: [
        { rotulo: 'Até R$ 500', valor: '500' },
        { rotulo: 'Até R$ 800', valor: '800' },
        { rotulo: 'Sem limite', valor: '' }
      ]
    }
  ];

  readonly etapa =
    signal(0);

  readonly respostas =
    signal<Record<string, string>>({});

  readonly mensagens =
    signal<Mensagem[]>([
      {
        autor: 'assistente',
        texto: 'Oi! Sou a assistente da Elegance Cintra Beauty. Vou te fazer 4 perguntas rapidinhas para indicar o perfume ideal.'
      },
      {
        autor: 'assistente',
        texto: 'Para quem é o perfume?'
      }
    ]);

  readonly perguntaAtual =
    computed(() => this.perguntas[this.etapa()] ?? null);

  /* ========================================
     RECOMENDAÇÃO (pontuação, sempre mostra algo)
  ======================================== */

  readonly sugestoes = computed<Produto[]>(() => {

    if (this.perguntaAtual()) {
      return [];
    }

    const r = this.respostas();
    const estilos = (r['estilo'] || '').split(',').filter(Boolean);
    const limite = Number(r['orcamento']) || Infinity;

    return this.produtoService
      .produtos()
      .map(produto => {

        let pontos = 0;

        if (r['genero']) {
          if (produto.genero === r['genero']) pontos += 5;
          else if (produto.genero === 'Unissex' && r['genero'] !== 'Infantil') pontos += 2;
          else pontos -= 6;
        }

        if (estilos.includes(produto.familiaOlfativa)) pontos += 3;

        if (r['ocasiao'] && (produto.ocasiao === r['ocasiao'] || produto.ocasiao === 'Ambos')) pontos += 2;

        if (produto.preco <= limite) pontos += 3;
        else pontos -= 4;

        if (produto.maisVendido) pontos += 1;

        return { produto, pontos };
      })
      .sort((a, b) => b.pontos - a.pontos)
      .slice(0, 3)
      .map(item => item.produto);
  });

  /* ========================================
     AÇÕES
  ======================================== */

  responder(
    opcao: Opcao
  ): void {

    const pergunta =
      this.perguntaAtual();

    if (!pergunta) {
      return;
    }

    this.respostas.update(r => ({ ...r, [pergunta.chave]: opcao.valor }));

    const proxima =
      this.perguntas[this.etapa() + 1];

    this.mensagens.update(lista => [
      ...lista,
      { autor: 'cliente', texto: opcao.rotulo },
      {
        autor: 'assistente',
        texto: proxima
          ? proxima.texto
          : 'Pronto! Separei estas sugestões para você:'
      }
    ]);

    this.etapa.update(e => e + 1);

    setTimeout(() => {
      document
        .querySelector('.assistente__conversa')
        ?.scrollTo({ top: 99999, behavior: 'smooth' });
    }, 30);
  }

  verProduto(
    produto: Produto
  ): void {
    this.detalhes.abrir(produto);
    this.fechar.emit();
  }

  recomecar(): void {
    this.etapa.set(0);
    this.respostas.set({});
    this.mensagens.set(this.mensagens().slice(0, 2));
  }
}
