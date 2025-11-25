import { Injectable, signal } from '@angular/core';
import { TileModel, TileType, AnimalType } from '../models/tile-model';
import { AnimalService } from './animal.service';



@Injectable({
  providedIn: 'root'
})
export class MapService {
  nbRows: number = 8;
  nbColumns: number = 8;
  mapName = signal<String>("defaultMapName");
  mapGrid = signal<TileModel[][]>([]);

  // hovered = [i, j] ou null
  hovered = signal<number[] | null>(null);

  constructor(private animalService: AnimalService) {
    this.generateDefaultMap();
  }

  setHovered(i: number | null, j?: number) {
    if (i === null) this.hovered.set(null);
    else this.hovered.set([i, j!]);
  }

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
  computeTileScore(temp:TileModel):number{
    if (this.animalService.bearClicked()){
      if (temp.type==TileType.TREE || temp.type==TileType.PLAIN) {
        return 6;
      }
      return 0;
    }
    if (this.animalService.fishClicked()){
      if (temp.type==TileType.WATER){
        return 8;
      }
      return 0;
    }
    if (this.animalService.foxClicked()){
      if (temp.type==TileType.TREE || temp.type==TileType.PLAIN) {
        return 5;
      }
      return 0;
    }
    return 0;
  }
  computeTileScoreNeighboor(temp:TileModel):number{
    if (this.animalService.bearClicked()){      
      if (temp.animal==AnimalType.FISH){
        return 7;
      }
      else if (temp.animal==AnimalType.FOX){
        return -2;
      }
      else if (temp.animal==AnimalType.BEAR){
        return -5;
      }
      else if (temp.type==TileType.TREE){
        return 4;
      }
    }
    return 0;
  }
}
