import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss'
})
export class SearchBarComponent {
  artistName = '';

  @Output() searchArtist = new EventEmitter<string>();

  onEnter(): void {
    const value = this.artistName.trim();

    if (value) {
      this.searchArtist.emit(value);
    }
  }
}