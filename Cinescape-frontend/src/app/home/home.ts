import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieService } from '../movieService';



@Component({
  
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home implements OnInit {

  private movieService = inject(MovieService);

  ngOnInit(): void {

    this.movieService.getMovies().subscribe({

      next: (data) => {
        console.log('Movies fetched from PostgreSQL:', data);
      },

      error: (err) => {
        console.error('Error fetching movies:', err);
      }

    });

  }

  movieCollection = this.movieService.filteredMovies;

}
