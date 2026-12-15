import { Component } from '@angular/core';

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
}
