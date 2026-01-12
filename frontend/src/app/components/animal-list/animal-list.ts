import { Component, effect, inject, signal } from '@angular/core';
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
  showBearImage = signal<boolean>(false);
  nombreOurs=this.animalService.nombreours;
  nombrePoissons=this.animalService.nombrepoissons;
  nombreRenards=this.animalService.nombrerenards;
  constructor(){
    let firstRun=true;
    effect(()=>{
      if (firstRun){
        firstRun=false;
        return;
      }
      this.gameService.turn;
      this.animalService.incrementAnimals();
      
    });
    effect(()=>{
      this.gameService.score;
    });
  }

  clickingBear(){
    if (this.nombreOurs()>0){
    this.animalService.selectBear();
    }
  }

  clickingFish(){
    if (this.nombrePoissons()>0){
      this.animalService.selectFish();
    }
  }

  clickingFox(){
    if (this.nombreRenards()>0){
    this.animalService.selectFox();
    }
  }
}
