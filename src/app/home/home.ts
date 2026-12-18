import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieService } from '../movie';



@Component({
  
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home {
  movieService = inject(MovieService);

  movieCollection = this.movieService.filteredMovies;


}
