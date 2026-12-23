import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})


export class BookingService {

  selectedSeats: string[] = [];
  theatreID: number = 0;

  constructor() { }

}
