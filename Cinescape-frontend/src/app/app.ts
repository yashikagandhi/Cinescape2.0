import { Component, inject, OnInit} from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Filter } from './filter/filter';
import { MovieService } from './movieService';
import { RouterOutlet,Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [Navbar, Filter, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit{

  

  router = inject(Router);
   ngOnInit() : void{
    console.log(this.router.url);
   }
  

  movieService = inject(MovieService);

  movieCollection = this.movieService.filteredMovies;

  activeFilters = {
    genres: [] as string[],
    languages: [] as string[],
    ratingSort: ''
  };

  selectedCity = '';
  searchText = '';

  applyFilters(filters: {
    genres: string[];
    languages: string[];
    ratingSort: string;
  }): void {
    this.activeFilters = filters;
    this.updateMovies();
  }

  applyCityFilter(selectedCity: { city: string }): void {
    this.selectedCity = selectedCity.city;
    this.updateMovies();
  }

  applySearch(searchText: string): void {
    this.searchText = searchText;
    this.updateMovies();
  }

  updateMovies(): void {


    let result = this.movieService.movieCollection.filter(movie => {

      const matchesGenre =
        this.activeFilters.genres.length === 0 ||
        this.activeFilters.genres.includes(movie.genre);

      const matchesLanguage =
        this.activeFilters.languages.length === 0 ||
        this.activeFilters.languages.includes(movie.language);

      const matchesCity =
        this.selectedCity === '' ||
        movie.city.includes(this.selectedCity);

      const matchesSearch =
        movie.name.toLowerCase().includes(this.searchText.toLowerCase());

        return matchesGenre && matchesLanguage && matchesCity && matchesSearch;
      });

      if (this.activeFilters.ratingSort === 'high') {
        result.sort((a, b) => b.rating - a.rating);
      }
      else if (this.activeFilters.ratingSort === 'low') {
        result.sort((a, b) => a.rating - b.rating);
      }

      

    this.movieService.filteredMovies.set(result);
  }


  selectedMovie: any = null;

  showMovieDetails(movie: any): void {
    this.selectedMovie = movie;
  }

  get isHomePage(): boolean {
    const path = this.router.url.split('?')[0];
    return path === '/' || path === '';
  }


}
