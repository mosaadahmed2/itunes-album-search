import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Album } from '../../models/album';

@Component({
  selector: 'app-album-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './albums-list.html',
  styleUrl: './albums-list.scss'
})
export class AlbumListComponent {
  @Input() albums: Album[] = [];
}