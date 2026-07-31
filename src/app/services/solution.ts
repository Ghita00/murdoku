import { Injectable } from '@angular/core';
import { Level } from '../objects/Level';
import { Avatar } from '../enums/avatar';
import { Tiles } from '../enums/tiels';

@Injectable({
  providedIn: 'root',
})
export class Solution {
  readonly ALL_LEVELS: Level[] = [
  {
    title: "Livello 1 - L'Esplorazione",
    nRows: 6,
    nCols: 6,
    avatars: [
      {
        img: Avatar.FUNGO,
        name: 'Fungo Spora',
        note: 'Nascosto nel giardino'
      },
      {
        img: Avatar.ZUCCA,
        name: 'Zucca SpaventOSA',
        note: 'Nel giardino est'
      },
      {
        img: Avatar.PROCIONE,
        name: 'Procione Scaltro',
        note: 'Esplora l\'esterno'
      },
      {
        img: Avatar.RANA,
        name: 'Rana Saltarina',
        note: 'Vicina all\'acqua'
      },
      {
        img: Avatar.POLPO,
        name: 'Polpo Profondo',
        note: 'Immerso nell\'acqua'
      },
      {
        img: Avatar.SQUALO,
        name: 'Squalo Guardiano',
        note: 'Pattuglia il lago'
      }
    ],
    cellPosition: [
      // --- RIGA 0: Zona Giardino (Sopra) ---
      { tiles: Tiles.GIARDINO },
      { tiles: Tiles.GIARDINO },
      { tiles: Tiles.GIARDINO },
      { tiles: Tiles.GIARDINO },
      { tiles: Tiles.GIARDINO },
      { tiles: Tiles.GIARDINO },

      // --- RIGA 1: Transizione Esterno / Ingresso ---
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.INTERNO },
      { tiles: Tiles.INTERNO },
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.ESTERNO },

      // --- RIGA 2: Interno dell'Edificio ---
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.INTERNO },
      { tiles: Tiles.INTERNO },
      { tiles: Tiles.INTERNO },
      { tiles: Tiles.INTERNO },
      { tiles: Tiles.ESTERNO },

      // --- RIGA 3: Sottofondi e Cantina ---
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.CANTINA },
      { tiles: Tiles.CANTINA },
      { tiles: Tiles.CANTINA },
      { tiles: Tiles.CANTINA },
      { tiles: Tiles.ESTERNO },

      // --- RIGA 4: Riva del Lago ---
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.ACQUA },
      { tiles: Tiles.ACQUA },
      { tiles: Tiles.ESTERNO },
      { tiles: Tiles.ESTERNO },

      // --- RIGA 5: Zona Acqua Profonda (Sotto) ---
      { tiles: Tiles.ACQUA },
      { tiles: Tiles.ACQUA },
      { tiles: Tiles.ACQUA },
      { tiles: Tiles.ACQUA },
      { tiles: Tiles.ACQUA },
      { tiles: Tiles.ACQUA }
    ]
  }
];


  getSolution(index: number): Level | null {
    if(index < 0 || index > this.ALL_LEVELS.length)
      return null;

    return this.ALL_LEVELS[index];
  }
}
