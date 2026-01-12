import { Component, inject, Signal, computed } from '@angular/core';
import { Map } from '../map/map';
import { CircularProgressBar } from '../circular-progress-bar/circular-progress-bar';
import { UndoRedo } from '../undo-redo/undo-redo';
import {AnimalList} from '../animal-list/animal-list';
import { MapService } from '../../services/map-service';
import { GameService } from '../../services/game-service';
import { SelectedAnimal } from '../selected-animal/selected-animal';
import { EndScreen } from '../end-screen/end-screen';

@Component({
  selector: 'app-game',
  imports: [Map, CircularProgressBar, AnimalList, SelectedAnimal, UndoRedo, EndScreen],
  templateUrl: './game.html',
  styleUrl: './game.css'
})
export class Game {
  private mapService=inject(MapService);
  private gameService=inject(GameService);

  mapName: Signal<any> = computed(() => {
    return this.mapService.mapName();
  });

  username: Signal<any> = computed(() => {
    return this.gameService.username();
  });

  onUsernameChange(value: string):void{
    if(value!=""){
      this.gameService.username.set(value);
    }
  }
}
