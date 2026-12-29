import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movieService';
import { theatre1AllSeats } from '../dummyData/theatre1-seats';
import { theatre2AllSeats } from '../dummyData/theatre2-seats';
import { SeatRow } from '../interfaces';
import { FormsModule } from '@angular/forms';
import { BookingPage } from '../booking-page/booking-page';
import { BookingService } from '../booking';


@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-select-seat',
  styleUrl: './select-seat.css',
  templateUrl: './select-seat.html',
})
export class SelectSeat implements OnInit {
  route: ActivatedRoute = inject(ActivatedRoute);

  router = inject(Router);
  

  movieService = inject(MovieService);
  bookingService = inject(BookingService);
  
  movieId = Number(this.route.snapshot.paramMap.get('id'));
  
  movie = this.movieService.movieCollection.find(
    movie => movie.id === this.movieId
  );

  theatreID = Number(this.route.snapshot.paramMap.get('theatre-id'));


  TheatreAllSeats: SeatRow[] = [];

  ngOnInit(): void {

    if (this.theatreID === 1) {
        this.TheatreAllSeats = theatre1AllSeats;
    }

    else if (this.theatreID === 2) {
        this.TheatreAllSeats = theatre2AllSeats;
    }
  }



  maxSeats = 1;

  selectedSeats: string[] = [];

  updateMaxSeats(value: number) {
    const seatLimit = Number(value);

 
    if (seatLimit < this.selectedSeats.length) {
        this.maxSeats = this.selectedSeats.length;
        return;
    }

    this.maxSeats = seatLimit;
  }


selectSeat(seatId: string) {

    if (this.selectedSeats.includes(seatId)) {

        this.selectedSeats = this.selectedSeats.filter(
            id => id !== seatId
        );

        return;
    }


    let remaining = this.maxSeats - this.selectedSeats.length;

    if (remaining <= 0) {
        return;
    }


    const section = this.TheatreAllSeats
        .flatMap(row => row.sections)
        .find(section =>
            section.seats.some(seat => seat?.id === seatId)
        );

    if (!section) {
        return;
    }


    const seatsInRow = section.seats;

    const startIndex = seatsInRow.findIndex(
        seat => seat?.id === seatId
    );

    for (let i = startIndex; i < seatsInRow.length; i++) {

        const seat = seatsInRow[i];


        if (seat === null || !seat.available) {
            break;
        }

        if (this.selectedSeats.includes(seat.id)) {
            continue;
        }

        this.selectedSeats.push(seat.id);

        remaining--;

        if (remaining === 0) {
            break;
        }

    }

}

  proceedToPayment() {

    this.bookingService.selectedSeats = this.selectedSeats;

    this.bookingService.theatreID = this.theatreID;

    this.router.navigate(['/payment', this.movieId, this.theatreID]);

  }





}
