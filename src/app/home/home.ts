import { Component, Input } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home {

  @Input() movieCollection: any[] = [];


}
