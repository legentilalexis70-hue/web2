import { Component, effect, inject } from '@angular/core';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-animal-list',
  imports: [],
  templateUrl: './animal-list.html',
  styleUrl: './animal-list.css'
})
export class AnimalList {
  private gameService =inject(GameService);
  nombreours: number = 1;
  nombrepoissons: number = 0;
  nombrerenards: number = 0;
  bearClicked: boolean = false;
  fishClicked: boolean = false;
  foxClicked: boolean = false;
  constructor(){
    setTimeout(()=>{
    effect(()=>{
      this.gameService.turn;
      this.nombreours=this.nombreours+1;
      this.nombrepoissons=this.nombrepoissons+1;
      this.nombrerenards=this.nombrerenards+1;
    });},4000);
  }

  clickingBear(){
    this.bearClicked=true;
    this.fishClicked=false;
    this.foxClicked=false;
  }

  clickingFish(){
    this.fishClicked=true;
    this.bearClicked=false;
    this.foxClicked=false;
  }

  clickingFox(){
    this.foxClicked=true;
    this.bearClicked=false;
    this.fishClicked=false;
  }
}
