import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movie';
import { theatre1AllSeats } from '../dummyData/theatre1-seats';

@Component({
  imports: [RouterLink],
  selector: 'app-select-seat',
  styleUrl: './select-seat.css',
  templateUrl: './select-seat.html',
})
export class SelectSeat {
  route: ActivatedRoute = inject(ActivatedRoute);

  movieService = inject(MovieService);
  
  movieId = Number(this.route.snapshot.paramMap.get('id'));
  
  movie = this.movieService.movieCollection.find(
    movie => movie.id === this.movieId
  );

  Theatre1AllSeats = theatre1AllSeats;
  


  maxSelections = 2;

  selectedSeat= "";

  selectSeat(seatId: string) {
    this.selectedSeat = seatId;
  }



}
