import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game-service';
import { MapService } from '../../services/map-service';
import { Router } from '@angular/router';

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

  onMapSelect(value:String){
    this.mapService.mapName.set("WIP wrong map loaded during dev: "+value);//WIP
    this.router.navigate(['/game']);//WIP, CHANGE THAT TO LOAD THE CORRECT MAP
  }
}
