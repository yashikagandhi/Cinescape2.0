import { Component, output } from '@angular/core';

@Component({
  imports: [],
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

  cityChanged = output<string>();

  onCityChange(event: Event): void {

    const city = (event.target as HTMLSelectElement).value;

    this.selectedCity = city;

    this.cityChanged.emit(city);

  }
}
