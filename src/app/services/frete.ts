import { Injectable } from '@angular/core';

export interface OpcaoFrete {
  id: string;
  nome: string;
  prazo: string;
  valor: number;
}

@Injectable({
  providedIn: 'root'
})
export class FreteService {

  calcular(cep: string): OpcaoFrete[] {

    const cepLimpo = cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
      return [];
    }

    const inicioCep = Number(cepLimpo.substring(0, 3));

    let pac = 0;
    let sedex = 0;
    let prazoPac = '';
    let prazoSedex = '';

    /*
      Valores ESTIMADOS.
      Não representam cotação oficial dos Correios.
    */

    // São Paulo capital e região próxima
    if (inicioCep >= 10 && inicioCep <= 99) {

      pac = 18.90;
      sedex = 27.90;

      prazoPac = '3 a 5 dias úteis';
      prazoSedex = '1 a 2 dias úteis';

    }

    // Interior de SP
    else if (inicioCep >= 100 && inicioCep <= 199) {

      pac = 22.90;
      sedex = 32.90;

      prazoPac = '4 a 7 dias úteis';
      prazoSedex = '2 a 4 dias úteis';

    }

    // Sudeste
    else if (inicioCep >= 200 && inicioCep <= 399) {

      pac = 27.90;
      sedex = 39.90;

      prazoPac = '5 a 8 dias úteis';
      prazoSedex = '2 a 5 dias úteis';

    }

    // Demais regiões
    else {

      pac = 34.90;
      sedex = 49.90;

      prazoPac = '7 a 12 dias úteis';
      prazoSedex = '4 a 8 dias úteis';

    }

    return [
      {
        id: 'pac',
        nome: 'PAC',
        prazo: prazoPac,
        valor: pac
      },
      {
        id: 'sedex',
        nome: 'SEDEX',
        prazo: prazoSedex,
        valor: sedex
      },
      {
        id: 'retirada',
        nome: 'Retirada na loja',
        prazo: 'Disponível após confirmação',
        valor: 0
      }
    ];
  }

}