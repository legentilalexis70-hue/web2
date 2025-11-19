import { Component,inject} from '@angular/core';
import { Tile } from '../tile/tile';
import { MapService } from '../../services/map-service';
import { TileModel, TileType,AnimalType } from '../../models/tile-model';

@Component({
  selector: 'app-map',
  imports: [Tile],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class Map {
  private mapService = inject(MapService);
  
  rows: number[] = Array(this.mapService.nbRows).fill(0).map((_, i) => i);//list of nb rows incrementing element [0,1,2,...]
  columns: number[] = Array(this.mapService.nbColumns).fill(0).map((_, i) => i);

  constructor(){
    //this.mapService.generateDefaultMap();
    this.mapService.generateRandomMap()
    setTimeout(()=>{
      this.mapService.editTile(new TileModel(5,5,0,TileType.PLAIN,AnimalType.BEAR));
    }, 3000);//check if display is updated
  }
}
