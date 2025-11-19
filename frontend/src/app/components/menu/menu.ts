import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game-service';
import { MapService } from '../../services/map-service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs/internal/lastValueFrom';
import { TileModel } from '../../models/tile-model';

export interface Foo {
      name: string;
      MapGrid: Array<Array<TileModel>>;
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

  onChange(event: Event){
    const inputElement = event.target as HTMLInputElement;
    const value = inputElement.value;
    this.gameService.username.set(value);
  }
  private readonly http = inject(HttpClient);
  onMapSelect(value:String){
//...
        lastValueFrom(this.http
          // `get` is generic: it specifies the expected type of the returned object
          .get<Foo>(`map/${value}`))
          // If your interface has no method, you can assign the returned JSON as a Foo instance
          // (only if the back-end sends an object that matches the interface Foo)
          .then(returnedData => this.mapService.mapName.set("WIP wrong map loaded during dev: "+returnedData.name))
          .catch((err: unknown) => {console.log(err)});//WIP
    this.router.navigate(['/game']);//WIP, CHANGE THAT TO LOAD THE CORRECT MAP
  }
}
