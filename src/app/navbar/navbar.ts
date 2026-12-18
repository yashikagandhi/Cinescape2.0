import { Component, output, inject } from '@angular/core';
import { Watchlist } from '../watchlist';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';


@Component({
  imports: [MatListModule, MatMenuModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})

export class Navbar {
  appName = 'Cinescape';

  selectedCity = 'Delhi';

  cities = [
    'Mumbai',
    'Delhi',
    'Pune',
    'Lucknow',
    'Chennai'
  ];

  OnCityChange(event: Event): void {
    const selected = event.target as HTMLSelectElement;

    if (selected) {
        this.selectedCity = selected.value;
        this.selectCity();
    }
}

  selectCity(): void{
    this.chosenCity.emit({
      city: this.selectedCity,
    });
  }

  chosenCity = output<{
    city: string;
  }>();

  searchQuery = '';

  OnSearch(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.searchQuery = input.value;

    this.searchName.emit(this.searchQuery);
  }

  searchName = output<string>();
  watchlist = inject(Watchlist);
  
}
