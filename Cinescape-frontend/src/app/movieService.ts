import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MovieObj } from './interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  movieCollection: MovieObj[] = [];

  filteredMovies = signal<MovieObj[]>([]); //good practice for empty array

  activeFilters = {
    genres: [] as string[],
    languages: [] as string[],
    ratingSort: '',
  };

  selectedCity = '';
  searchText = '';

  updateFilters(filters: { genres: string[]; languages: string[]; ratingSort: string }): void {
    this.activeFilters = filters;
    this.updateMovies();
  }

  updateCity(city: string): void {
    this.selectedCity = city;
    console.log("check update city func");
    this.updateMovies();
  }

  updateSearch(search: string): void {
    this.searchText = search;
    this.updateMovies();
  }

  updateMovies(): void {
    let result = this.movieCollection.filter((movie) => {
      const matchesGenre =
        this.activeFilters.genres.length === 0 || this.activeFilters.genres.includes(movie.genre);

      const matchesLanguage =
        this.activeFilters.languages.length === 0 ||
        this.activeFilters.languages.includes(movie.language);

      const matchesCity = this.selectedCity === '' || movie.city.includes(this.selectedCity);

      const matchesSearch = movie.name.toLowerCase().includes(this.searchText.toLowerCase());

      return matchesGenre && matchesLanguage && matchesCity && matchesSearch;
    });

    if (this.activeFilters.ratingSort === 'high') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (this.activeFilters.ratingSort === 'low') {
      result.sort((a, b) => a.rating - b.rating);
    }

    console.log(this.selectedCity);
    console.log(this.filteredMovies);

    this.filteredMovies.set(result);
  }

  private http = inject(HttpClient);

  private apiHost = 'http://localhost:5050';

  getMovies(): Observable<MovieObj[]> {
    return this.http.get<MovieObj[]>(`${this.apiHost}/movies`);
  }

  getMovieById(id: number): Observable<MovieObj> {
    return this.http.get<MovieObj>(`${this.apiHost}/movies/${id}`);
  }

  addMovie(movie: MovieObj): Observable<MovieObj> {
    return this.http.post<MovieObj>(`${this.apiHost}/movies`, movie);
  }

  deleteMovie(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiHost}/movies/${id}`);
  }
}