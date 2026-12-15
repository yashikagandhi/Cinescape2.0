import { Component, inject} from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Filter } from './filter/filter';
import { MovieService } from './movie';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [Navbar, Filter, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App{

  movieService = inject(MovieService);

  movieCollection = this.movieService.movieCollection;

  filteredMovies = this.movieCollection;

  applyFilters(filters: {
    genres: string[];
    languages: string[];
    ratingSort: string;
  }): void {

    this.filteredMovies = this.movieCollection.filter(movie => {

      const matchesGenre =
        filters.genres.length === 0 ||
        filters.genres.includes(movie.genre);

      const matchesLanguage =
        filters.languages.length === 0 ||
        filters.languages.includes(movie.language);

      return matchesGenre && matchesLanguage;

    });

    console.log(filters.ratingSort);

    if (filters.ratingSort === 'high') {
      this.filteredMovies.sort((a, b) => b.rating - a.rating);

    }else if (filters.ratingSort === 'low') {
      this.filteredMovies.sort((a, b) => a.rating - b.rating);
    }

    this.movieService.filteredMovies.set(this.filteredMovies);

  }
  

  applyCityFilter(selectedCity: {
    city: string;
  }): void{

    this.filteredMovies = this.movieCollection.filter((movie) => {
        return movie.city.includes(selectedCity.city);
    });

    this.movieService.filteredMovies.set(this.filteredMovies);
  }

  searchText = '';

  applySearch(searchText: string): void {
    this.filteredMovies = this.movieCollection.filter((movie) => {
        return movie.name.toLowerCase().includes(searchText.toLowerCase());
    });

    this.movieService.filteredMovies.set(this.filteredMovies);
    
  }

  selectedMovie: any = null;

  showMovieDetails(movie: any): void {
    this.selectedMovie = movie;
  }


}
