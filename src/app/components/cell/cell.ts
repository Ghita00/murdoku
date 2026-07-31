import { Component, Input } from '@angular/core';
import { CellPosition } from '../../objects/CellPosition';

@Component({
  selector: 'app-cell',
  imports: [],
  templateUrl: './cell.html',
  styleUrl: './cell.css',
})
export class Cell {
  @Input() cellPosition!: CellPosition;

}
