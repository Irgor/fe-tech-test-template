import { Component } from '@angular/core';
import gamesJson from '../assets/games.json';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  games = gamesJson.games;

  constructor() {
    console.log(this.games);
  }
}
