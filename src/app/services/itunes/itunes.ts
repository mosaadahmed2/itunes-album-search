import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Album } from '../../models/album';

interface ItunesResponse {
  resultCount: number;
  results: Album[];
}

@Injectable({
  providedIn: 'root'
})
export class ItunesService {

  constructor(private http: HttpClient) {}

  searchAlbums(artistName: string): Observable<ItunesResponse> {
    const url = `https://itunes.apple.com/search?media=music&entity=album&attribute=artistTerm&limit=50&term=${encodeURIComponent(artistName)}`;
    return this.http.get<ItunesResponse>(url);
  }
}