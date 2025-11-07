import { Component } from '@angular/core';
import { Map } from '../map/map';
import { CircularProgressBar } from '../circular-progress-bar/circular-progress-bar';

@Component({
  selector: 'app-game',
  imports: [Map, CircularProgressBar],
  templateUrl: './game.html',
  styleUrl: './game.css'
})
export class Game {

}
