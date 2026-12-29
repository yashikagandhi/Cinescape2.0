import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MovieObj } from './interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  movieCollection: MovieObj[] = [
    {
      id: 101,
      name: 'Ramayana',
      genre: 'Sci-Fi',
      language: 'English',
      rating: 8.8,
      releaseYear: 2010,
      ticketPrice: 250,
      isAvailable: true,
      image: '/images/Ramayana.jpg',
      city: ['Mumbai', 'Delhi', 'Lucknow', 'Pune', 'Chennai'],
    },

    {
      id: 102,
      name: 'Yeh Prem Mol Liya',
      genre: 'Sci-Fi',
      language: 'English',
      rating: 8.7,
      releaseYear: 2014,
      ticketPrice: 300,
      isAvailable: true,
      image: '/images/YehPremMolLiya.jpg',
      city: ['Mumbai', 'Delhi'],
    },

    {
      id: 103,
      name: 'Avengers: Doomsday',
      genre: 'Action',
      language: 'English',
      rating: 8.5,
      releaseYear: 2026,
      ticketPrice: 350,
      isAvailable: true,
      image: '/images/AvengersDoomsday.jpg',
      city: ['Pune', 'Lucknow'],
    },

    {
      id: 104,
      name: 'Gunmaaster: G9',
      genre: 'Action',
      language: 'Hindi',
      rating: 7.8,
      releaseYear: 2023,
      ticketPrice: 200,
      isAvailable: true,
      image: '/images/GunmaasterG9.jpg',
      city: ['Delhi', 'Pune', 'Mumbai'],
    },

    {
      id: 105,
      name: 'Eetha',
      genre: 'Drama',
      language: 'Hindi',
      rating: 8.3,
      releaseYear: 2016,
      ticketPrice: 180,
      isAvailable: false,
      image: '/images/Eetha.jpg',
      city: ['Chennai', 'Mumbai', 'Delhi', 'Lucknow'],
    },

    {
      id: 106,
      name: 'Dune',
      genre: 'Sci-Fi',
      language: 'English',
      rating: 8.0,
      releaseYear: 2021,
      ticketPrice: 280,
      isAvailable: true,
      image: '/images/Dune.jpg',
      city: ['Chennai'],
    },

    {
      id: 107,
      name: 'King Of Salangpur',
      genre: 'Comedy',
      language: 'Hindi',
      rating: 8.4,
      releaseYear: 2009,
      ticketPrice: 220,
      isAvailable: true,
      image: '/images/KingOfSalangpur.jpg',
      city: ['Delhi', 'Lucknow', 'Pune'],
    },

    {
      id: 108,
      name: 'Maatrubhumi',
      genre: 'Action',
      language: 'English',
      rating: 9.0,
      releaseYear: 2008,
      ticketPrice: 270,
      isAvailable: false,
      image: '/images/Matrubhumi.jpg',
      city: ['Lucknow'],
    },

    {
      id: 109,
      name: 'You Can See Everything',
      genre: 'Drama',
      language: 'English',
      rating: 9.5,
      releaseYear: 2008,
      ticketPrice: 270,
      isAvailable: false,
      image: '/images/YouCanSeeEverything.jpg',
      city: ['Mumbai', 'Delhi', 'Lucknow', 'Pune', 'Chennai'],
    },

    {
      id: 110,
      name: 'AadiAnant',
      genre: 'Drama',
      language: 'Hindi',
      rating: 8.1,
      releaseYear: 2008,
      ticketPrice: 270,
      isAvailable: false,
      image: '/images/AadiAnant.jpg',
      city: ['Mumbai', 'Delhi', 'Lucknow', 'Pune', 'Chennai'],
    },

    {
      id: 111,
      name: 'Amba',
      genre: 'Drama',
      language: 'Hindi',
      rating: 8.1,
      releaseYear: 2008,
      ticketPrice: 270,
      isAvailable: false,
      image: '/images/Amba.jpg',
      city: ['Mumbai', 'Delhi', 'Lucknow', 'Pune', 'Chennai'],
    },

    {
      id: 112,
      name: 'Kabhi Khushi Kabhi Gam',
      genre: 'Comedy',
      language: 'Hindi',
      rating: 8.1,
      releaseYear: 2008,
      ticketPrice: 270,
      isAvailable: false,
      image: '/images/KabhiKhushiKabhiGham.jpg',
      city: ['Mumbai', 'Delhi', 'Lucknow', 'Pune', 'Chennai'],
    },
  ];

  filteredMovies = signal(this.movieCollection);

  activeFilters = {
    genres: [] as string[],
    languages: [] as string[],
    ratingSort: '',
  };

  selectedCity = 'Delhi';
  searchText = '';

  updateFilters(filters: { genres: string[]; languages: string[]; ratingSort: string }): void {
    this.activeFilters = filters;
    this.updateMovies();
  }

  updateCity(city: string): void {
    this.selectedCity = city;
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

    this.filteredMovies.set(result);
  }

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5050/movies';

  getMovies(): Observable<MovieObj[]> {
    return this.http.get<MovieObj[]>(this.apiUrl);
  }

  
  getMovieById(id: number): Observable<MovieObj> {
    return this.http.get<MovieObj>(`${this.apiUrl}/${id}`);
  }

  
  addMovie(movie: MovieObj): Observable<MovieObj> {
    return this.http.post<MovieObj>(this.apiUrl, movie);
  }

  deleteMovie(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
