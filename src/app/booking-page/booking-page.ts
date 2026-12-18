import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movie';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  imports: [RouterLink, MatChipsModule],
  selector: 'app-booking-page',
  styleUrl: './booking-page.css',
  templateUrl: './booking-page.html',
})
export class BookingPage {
  route: ActivatedRoute = inject(ActivatedRoute);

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

  theatres = [
    'Cinepolis: Nexus Seawoods, Nerul, Navi Mumbai',
    'Cinepolis: Lake shore, Thane (EX Vivana Mall)',
    'INOX Megaplex: Sky City Mall, Boriwali'
  ];

  showtimes = ['6:10 PM', '9:00 PM', '11:20 PM'];

  selectedDate = '';

  selectedTime = '';

  selectDate(date: string) {
    this.selectedDate = date;
    this.selectedTime = '';
  }

  selectTime(time: string) {
    this.selectedTime = time;
  }



}
