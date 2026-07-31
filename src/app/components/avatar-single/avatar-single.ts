import { Component, Input } from '@angular/core';
import { Avatar } from '../../enums/avatar';
import { AvatarInfo } from '../../objects/AvatarInfo';

@Component({
  selector: 'app-avatar-single',
  imports: [],
  templateUrl: './avatar-single.html',
  styleUrl: './avatar-single.css',
})
export class AvatarSingle {
  @Input() avatar!: AvatarInfo;

}
