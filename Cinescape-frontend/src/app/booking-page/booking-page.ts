import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movieService';
import { MatChipsModule } from '@angular/material/chips';
import { theatre } from '../interfaces';


@Component({
  imports: [RouterLink, MatChipsModule],
  selector: 'app-booking-page',
  styleUrl: './booking-page.css',
  templateUrl: './booking-page.html',
})
export class BookingPage {
  route: ActivatedRoute = inject(ActivatedRoute);

  router = inject(Router)

  movieService = inject(MovieService);
  
  movieId = Number(this.route.snapshot.paramMap.get('id'));
  
  movie = this.movieService.movieCollection.find(
    movie => movie.id === this.movieId
  );

  dates = [
    { day: '31', month: 'DEC', label: '31 December' },
    { day: '02', month: 'JAN', label: '2 January' },
    { day: '05', month: 'JAN', label: '5 January' },
    { day: '07', month: 'JAN', label: '7 January' }
  ];


  theatres: theatre[] = [
    {id: 1, name: "Cinepolis: Nexus Seawoods, Nerul, Navi Mumbai", showTimes: ['6:10 PM', '9:00 PM', '11:20 PM']   },
    {id: 2, name: "Cinepolis: Nexus Seawoods, Nerul, Navi Mumbai", showTimes: ['6:10 PM', '9:00 PM', '11:20 PM']   },
    {id: 3, name: "Cinepolis: Nexus Seawoods, Nerul, Navi Mumbai", showTimes: ['6:10 PM', '9:00 PM', '11:20 PM']   },
  ]


  selectedDate = '';

  selectedTime = '';

  selectDate(date: string) {
    this.selectedDate = date;
    
  }

  selectTime(time: string) {
    this.selectedTime = time;
  }

  goToSeats(theatreId: number, time: string) {
    if (!this.movie) return;

    this.selectTime(time);
    this.router.navigate(['/selectSeat', this.movie.id, theatreId]);
  }



}
