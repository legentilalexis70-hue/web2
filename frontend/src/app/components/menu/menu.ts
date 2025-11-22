import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game-service';
import { MapService } from '../../services/map-service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { TileModel } from '../../models/tile-model';
import { lastValueFrom } from 'rxjs';

export interface GameDTO {
  name: string;
  mapgrid: Array<Array<TileModel>>;
  score: Int16Array;
  turn: Int16Array;
}

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})

  export class Menu {
  private gameService = inject(GameService);
  private mapService = inject(MapService);
  private router = inject(Router);
  private http = inject(HttpClient);


  onChange(event: Event){
    const inputElement = event.target as HTMLInputElement;
    const value = inputElement.value;
    this.gameService.username.set(value);
  }

  onMapSelect(value:String){
    this.mapService.mapName.set("Map does not exist: "+value);//WIP
    
    lastValueFrom(this.http
                  .get<GameDTO>(`api/v1/public/map/${value}`))//http GET
                  .then(data => {
                    this.mapService.mapName.set("loaded name: "+data.name);//set map name
                    console.log(data.mapgrid);//ATTRIBUTES MUST BE LOWERCASE (so not "mapGrid")
                  })
                  .catch((err: unknown) => {console.log(err)}
    );
    this.router.navigate(['/game']);//WIP, CHANGE THAT TO LOAD THE CORRECT MAP
  }
}
