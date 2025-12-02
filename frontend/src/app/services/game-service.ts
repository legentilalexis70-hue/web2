<<<<<<< frontend/src/app/services/game-service.ts
import { inject, Injectable, signal, effect } from '@angular/core';
import { GameDTO } from '../models/tile-model';
import { lastValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { MapService } from './map-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  score = signal<number>(0);
  maxScore = signal<number>(0);
  turn = signal<number>(0);
  username = signal<String>("defaultUsername");

<<<<<<< frontend/src/app/services/game-service.ts
  private mapService = inject(MapService);
  private router = inject(Router);
  private http = inject(HttpClient)

  constructor() {
    effect(() => {
      // Cette ligne s'exécutera à chaque fois que score change
      const currentScore = this.score();
      let s = 0;
      let i = 0;
      while (s<=currentScore) {
        i++;
        s = s + 8*i
      }
      this.turn.set(i);
      this.maxScore.set(s);
  });
  }

  endGame(){
    const gameData: GameDTO = {name: this.mapService.mapName().valueOf(), mapgrid: this.mapService.mapGrid(), score: this.score(), turn: this.turn()};//valueOf because else type mismatch between string and String
    lastValueFrom(this.http.put("api/v1/public/map/save",gameData)).then(() => {console.log("random map updated as "+this.username())});

    this.router.navigate(['/menu']);
  }
}
