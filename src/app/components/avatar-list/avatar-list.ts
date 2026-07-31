import { Component, Input } from '@angular/core';
import { Avatar } from '../../enums/avatar';
import { AvatarSingle } from '../avatar-single/avatar-single';
import { AvatarInfo } from '../../objects/AvatarInfo';

@Component({
  selector: 'app-avatar-list',
  imports: [AvatarSingle],
  templateUrl: './avatar-list.html',
  styleUrl: './avatar-list.css',
})
export class AvatarList {
  @Input() avatars: AvatarInfo[] = [];

  
}
