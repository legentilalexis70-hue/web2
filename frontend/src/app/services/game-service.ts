import { inject, Injectable, signal } from '@angular/core';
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

  private mapService = inject(MapService);
  private router = inject(Router);
  private http = inject(HttpClient)

  endGame(){
    const gameData: GameDTO = {name: this.mapService.mapName().valueOf(), mapgrid: this.mapService.mapGrid(), score: this.score(), turn: this.turn()};//valueOf because else type mismatch between string and String
    lastValueFrom(this.http.put("api/v1/public/map/save",gameData)).then(() => {console.log("random map updated as "+this.username())});

    this.router.navigate(['/menu']);
  }
}
