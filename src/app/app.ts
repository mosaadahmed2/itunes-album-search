import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBarComponent } from './components/search-bar/search-bar';
import { AlbumListComponent } from './components/albums-list/albums-list';
import { ItunesService } from './services/itunes/itunes';
import { Album } from './models/album';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SearchBarComponent,
    AlbumListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  albums: Album[] = [];
  searchedArtist = '';
  hasSearched = false;
  loading = false;

  constructor(private itunesService: ItunesService) {}

  searchAlbums(artistName: string): void {
    this.searchedArtist = artistName;
    this.hasSearched = true;
    this.loading = true;

    this.itunesService.searchAlbums(artistName).subscribe({
      next: (response) => {
        this.albums = response.results;
        this.loading = false;
      },
      error: () => {
        this.albums = [];
        this.loading = false;
      }
    });
  }
}