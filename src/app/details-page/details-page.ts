import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movie';
import { Watchlist } from '../watchlist';

@Component({
  imports: [],
  selector: 'app-details-page',
  styleUrl: './details-page.css',
  templateUrl: './details-page.html',
})
export class DetailsPage {
  route: ActivatedRoute = inject(ActivatedRoute);

  movieService = inject(MovieService);

  movieId = Number(this.route.snapshot.paramMap.get('id'));

  movie = this.movieService.movieCollection.find(
    movie => movie.id === this.movieId
  );

  watchlist = inject(Watchlist)


  


}
