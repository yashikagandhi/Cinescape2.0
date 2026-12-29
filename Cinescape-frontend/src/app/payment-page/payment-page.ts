import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movieService';
import { theatre1AllSeats } from '../dummyData/theatre1-seats';
import { theatre2AllSeats } from '../dummyData/theatre2-seats';
import { SeatRow } from '../interfaces';
import { BookingService } from '../booking';

@Component({
  imports: [],
  selector: 'app-payment-page',
  styleUrl: './payment-page.css',
  templateUrl: './payment-page.html',
})
export class PaymentPage implements OnInit {

    route: ActivatedRoute = inject(ActivatedRoute);

    movieService = inject(MovieService);

    bookingService = inject(BookingService);

    movieId = Number(this.route.snapshot.paramMap.get('id'));

    movie = this.movieService.movieCollection.find(
        movie => movie.id === this.movieId
    );

    selectedSeats: string[] = [];

    total = 0;

    theatreID = 0;

    TheatreAllSeats: SeatRow[] = [];

    ngOnInit(): void {

        this.selectedSeats = this.bookingService.selectedSeats;

        this.theatreID = this.bookingService.theatreID;

        if (this.theatreID === 1) {
            this.TheatreAllSeats = theatre1AllSeats;
        }
        else if (this.theatreID === 2) {
            this.TheatreAllSeats = theatre2AllSeats;
        }

        this.total = this.calculateTotalCost(this.selectedSeats);

        console.log("Selected seats:", this.selectedSeats);

        console.log("Theatre ID:", this.theatreID);

        console.log("Theatre data:", this.TheatreAllSeats);

        console.log("Calculated total:", this.total);

    }

    calculateTotalCost(seatIds: string[]): number {

    let total = 0;

    for (const row of this.TheatreAllSeats) {

      for (const section of row.sections) {

        for (const seat of section.seats) {

          if (seat !== null && seatIds.includes(seat.id)) {

            total += seat.cost;

          }

        }

      }

    }

    return total;

  }

}

    

    



  




  

    


