import { Component, effect, inject } from '@angular/core';
import { AnimalService } from '../../services/animal.service';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-animal-list',
  templateUrl: './animal-list.html',
  styleUrl: './animal-list.css'
})
export class AnimalList {
  private gameService =inject(GameService);
  private animalService = inject(AnimalService);
  nombreours=1;
  nombrepoissons=0;
  nombrerenards=0;
  constructor(){
    setTimeout(()=>{
    effect(()=>{
      this.gameService.turn;
      this.nombreours=this.nombreours+1;
      this.nombrepoissons=this.nombrepoissons+1;
      this.nombrerenards=this.nombrerenards+1;
    });},4000);
    effect(()=>{
      //let score= this.currentTileScore();
    });
  }

  clickingBear(){
    this.animalService.setBearClicked(true);
    this.animalService.setFishClicked(false);
    this.animalService.setFoxClicked(false);
    this.nombreours=this.nombreours-1;
  }

  clickingFish(){
    this.animalService.setFishClicked(true);
    this.animalService.setBearClicked(false);
    this.animalService.setFoxClicked(false);
  }

  clickingFox(){
    this.animalService.setFoxClicked(true);
    this.animalService.setBearClicked(false);
    this.animalService.setFishClicked(false);
  }
}
