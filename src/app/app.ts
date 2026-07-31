import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Table } from './components/table/table';
import { Level } from './objects/Level';
import { Solution } from './services/solution';
import { AvatarList } from "./components/avatar-list/avatar-list";

@Component({
  selector: 'app-root',
  imports: [Table, AvatarList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('murdoku');
  private ss: Solution = inject(Solution)
  levelToPlay: WritableSignal<Level | null> = signal(null);

  ngOnInit(): void {
    this.levelToPlay.set(this.ss.getSolution(0))
  }
}
