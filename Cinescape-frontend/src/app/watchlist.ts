import { Injectable, signal, inject } from '@angular/core';
import { MovieService } from './movieService';

type Movie = MovieService['movieCollection'][number];

@Injectable({
  providedIn: 'root'
})

export class Watchlist {
    

    moviesAdded = signal<Movie[]>([]);

    count = signal(0);

  increment(movie: Movie): void {
    if (!this.moviesAdded().some(m => m.id === movie.id)) {
      this.moviesAdded.update(list => [...list, movie]);
    }

    this.count.update(val => val + 1);
  }

  decrement(movieId: number): void {
    this.moviesAdded.update(list =>
      list.filter(movie => movie.id !== movieId)
    );

    this.count.update(val => Math.max(0, val - 1));
  }

  isAdded(movieId: number): boolean {
    return this.moviesAdded().some(movie => movie.id === movieId);
  }

  toggle(movie: Movie): void {
    if (this.isAdded(movie.id)) {
      this.decrement(movie.id);
    } else {
      this.increment(movie);
    }
  }
}
