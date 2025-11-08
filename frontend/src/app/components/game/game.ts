import { Component } from '@angular/core';
import { Map } from '../map/map';
import { CircularProgressBar } from '../circular-progress-bar/circular-progress-bar';
import {AnimalList} from '../animal-list/animal-list';

@Component({
  selector: 'app-game',
  imports: [Map, CircularProgressBar, AnimalList],
  templateUrl: './game.html',
  styleUrl: './game.css'
})
export class Game {
}
