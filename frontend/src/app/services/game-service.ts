import { inject, Injectable, signal, effect } from '@angular/core';
import { AnimalType, GameDTO, TileModel } from '../models/tile-model';
import { lastValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { MapService } from './map-service';
import { Router } from '@angular/router';
import { AnimalService } from './animal.service';
import { createDefaultMemento, Memento } from '../commands/mapCommand';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  score = signal<number>(0);
  maxScore = signal<number>(0);
  previousMaxScore = signal<number>(0);
  turn = signal<number>(0);
  username = signal<String>("defaultUsername");
  endGameClicked=signal<boolean>(false);

  private mapService = inject(MapService);
  private animalService = inject(AnimalService);
  private router = inject(Router);
  private http = inject(HttpClient);


  constructor() {

    effect(() => {
      // Cette ligne s'exécutera à chaque fois que score change
      const currentScore = this.score();
      const previous= this.turn();
      let s = 0;
      let i = 0;
      while (s<=currentScore) {
        i++;
        s = s + 8*i
      }
      this.turn.set(i);
      this.maxScore.set(s);
      // On calcule la différence de tour afin de savoir coombien d'animaux on doit incrémenter
      const j = i - previous;
      for (let k = 0; k < j; k++) {
        this.animalService.incrementAnimals();
      }
      this.previousMaxScore.set(s-8*i);
  });
  }

  endGame(){
    const gameData: GameDTO = {name: this.mapService.mapName().valueOf(), mapgrid: this.mapService.mapGrid(), score: this.score(), turn: this.turn()};//valueOf because else type mismatch between string and String
    lastValueFrom(this.http.put("api/v1/public/map/save",gameData)).then(() => {console.log("random map updated as "+this.username())});
    this.endGameClicked.set(false);
    this.newGame();
    this.router.navigate(['/menu']);
  }

  updateTotalScore(): number {
    const grid = this.mapService.mapGrid?.();
    if (!grid) {
      this.score.set(0);
      return 0;
    }
    let sum = 0;
    if (this.animalService.bearClicked() || this.animalService.foxClicked() || this.animalService.fishClicked()) {
      grid.forEach(row => {
        row.forEach(tile => {
          if (tile.tileScore != 0) { sum += tile.tileScore; }
        })});
      this.score.set(sum+this.score());
    }
    return sum;
  } 

  PlaceAnimalOnTile(temp:TileModel):void{//spawn conditions already set in the clickbinder
    if (this.animalService.bearClicked()){
      this.updateTotalScore();
      this.animalService.decrementOurs();
      this.mapService.editTile(new TileModel(temp.i,temp.j,temp.tileScore,temp.type,AnimalType.BEAR));
      temp.animal=AnimalType.BEAR;
      return;
    }
    else if (this.animalService.fishClicked()){
      this.updateTotalScore();
      this.animalService.decrementPoissons();
      this.mapService.editTile(new TileModel(temp.i,temp.j,temp.tileScore,temp.type,AnimalType.FISH));
      return;
    }
    else if (this.animalService.foxClicked()){
      this.updateTotalScore();
      this.animalService.decrementRenards();
      this.mapService.editTile(new TileModel(temp.i,temp.j,temp.tileScore,temp.type,AnimalType.FOX));
      return;
    }
    return;
  }

  newGame(){
    let temp:Memento=createDefaultMemento();

    this.score.set(temp.score);
    this.maxScore.set(temp.maxScore);
    this.previousMaxScore.set(temp.previousMaxScore);
    this.turn.set(temp.turn);

    this.animalService.bearClicked.set(temp.bearClicked);
    this.animalService.fishClicked.set(temp.fishClicked);
    this.animalService.foxClicked.set(temp.foxClicked);
    this.animalService.nombreours.set(temp.nombreours);
    this.animalService.nombrepoissons.set(temp.nombrepoissons);
    this.animalService.nombrerenards.set(temp.nombrerenards);
  }
}
