import { Component, input } from '@angular/core';
import { Cell } from '../cell/cell';
import { CellPosition } from '../../objects/CellPosition';

@Component({
  selector: 'app-table',
  imports: [Cell],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
  // Signal inputs: sono automaticamente Signal e obbligatori (.required) o con valore di default
  readonly title = input.required<string>(); 
  readonly nRows = input.required<number>({ alias: 'inputRows' }); 
  readonly nCols = input.required<number>({ alias: 'inputCols' }); 
  readonly cellPositions = input<CellPosition[]>([]); // opzionale con valore di default array vuoto

  // Metodi helper per iterare nel template HTML
  get rowsArray(): number[] {
    return Array.from({ length: this.nRows() }, (_, i) => i);
  }

  get colsArray(): number[] {
    return Array.from({ length: this.nCols() }, (_, i) => i);
  }

  getFlatIndex(row: number, col: number): number {
    return (row * this.nCols()) + col;
  }
}