import { Component, computed, inject, Signal } from '@angular/core';
import { GameService } from '../../services/game-service';
import { MapService } from '../../services/map-service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { GameDTO } from '../../models/tile-model';
import { lastValueFrom } from 'rxjs';


@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})

  export class Menu {
  public gameService = inject(GameService);//so the html part can access it
  private mapService = inject(MapService);
  private router = inject(Router);
  private http = inject(HttpClient);

  mapList: GameDTO[] = [];

  constructor(){
    lastValueFrom(this.http.get<GameDTO[]>("api/v1/public/map/listMap"))
                  .then(data => {
                    this.mapList = data;
                  })
                  .catch((err: unknown) => {console.log(err)});
  }

  onChange(event: Event){
    const inputElement = event.target as HTMLInputElement;
    const value = inputElement.value;
    this.gameService.username.set(value);
  }

  onMapSelect(value:String){
    if(value=="random"){//edge case
      const randomName=this.makeid(10)
      this.mapService.mapName.set(randomName)
      this.mapService.nbRows.set(8);
      this.mapService.nbColumns.set(8);
      this.mapService.generateRandomMap()

      const gameData: GameDTO = {name: randomName,mapgrid: this.mapService.mapGrid(), score: 0, turn: 42};
      lastValueFrom(this.http.post("api/v1/public/map/save",gameData)).then(() => {console.log("random map saved as "+randomName)})//NOT POSTING CORRECTLY
    }else{
      lastValueFrom(this.http.get<GameDTO>(`api/v1/public/map/${value}`))//http GET
                    .then(data => {
                      this.mapService.mapName.set("loaded name: "+data.name)//set map name
                      this.mapService.loadMapFromBackend(data)
                    })
                    .catch((err: unknown) => {console.log(err)});
    }
    this.router.navigate(['/game']);
  }

  makeid(length:number) {//https://stackoverflow.com/questions/1349404/generate-a-string-of-random-characters
    var result           = '';
    var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

username: Signal<any> = computed(() => {
    return this.gameService.username();
});
}
