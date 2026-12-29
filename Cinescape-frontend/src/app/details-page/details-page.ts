import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movieService';
import { Watchlist } from '../watchlist';
import { BookingPage } from '../booking-page/booking-page';
import { RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  imports: [MatButtonModule, MatIconModule, MatChipsModule, BookingPage, RouterLink],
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
