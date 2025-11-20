import { Injectable,signal} from '@angular/core';
import { TileModel,TileType,AnimalType } from '../models/tile-model';


@Injectable({
  providedIn: 'root'
})
export class MapService {
  nbRows: number = 8;
  nbColumns: number = 8;
  mapName =signal<String>("defaultMapName");
  mapGrid = signal<TileModel[][]>([]);

  generateDefaultMap(): void {//MUST BE CALLED FIRST SO THE TILES BIND TO THE ELEMENT ONCE THEY ARE
    const newGrid: TileModel[][]=[]

    for (let i = 0; i < this.nbRows; i++) {
      const row: TileModel[] = [];
      
      for (let j = 0; j < this.nbColumns; j++) {
        const defaultTile = new TileModel(i,j,0,TileType.PLAIN,AnimalType.EMPTY);
        row.push(defaultTile);
      }
      newGrid.push(row);
    }
    this.mapGrid.set(newGrid)
  }

  generateRandomMap(): void {
    const newGrid: TileModel[][]=[]

    for (let i = 0; i < this.nbRows; i++) {
      const row: TileModel[] = [];
      
      for (let j = 0; j < this.nbColumns; j++) {
        let random1 = Math.floor(Math.random() * TileModel.tileTypeValues.length);
        const randomTile = new TileModel(i,j,0,TileModel.tileTypeValues[random1],AnimalType.EMPTY);
        row.push(randomTile);
      }
      newGrid.push(row);
    }
    this.mapGrid.set(newGrid);
  }

  editTile(tileModel:TileModel): void {
    const newGrid: TileModel[][]=[]

    for (let i = 0; i < this.nbRows; i++) {
      const row: TileModel[] = [];
      
      for (let j = 0; j < this.nbColumns; j++) {
        if (tileModel.i==i && tileModel.j==j){
          row.push(tileModel);
        }else{
          let sameTile = this.mapGrid()[i][j];
          row.push(sameTile);
        }
        
      }
      newGrid.push(row);
    }
    this.mapGrid.set(newGrid);
  }
   
}
