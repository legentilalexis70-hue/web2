
import { Injectable,inject, signal } from '@angular/core';
import { TileModel, TileType, AnimalType, GameDTO } from '../models/tile-model';
import { AnimalService } from './animal.service';
import { GameService } from './game-service';

@Injectable({
  providedIn: 'root'
})
export class MapService {
  nbRows = signal<number>(8);
  nbColumns = signal<number>(8);
  mapName =signal<String>("defaultMapName");
  mapGrid = signal<TileModel[][]>([]);
  gameService=inject(GameService); 

  // hovered = [i, j] ou null
  hovered = signal<number[] | null>(null);

  setHovered(i: number | null, j?: number) {
    if (i === null) {
      this.hovered.set(null);
    } else {
      this.hovered.set([i, j!]);
    }
  }

  constructor(private animalService: AnimalService) {
    this.generateDefaultMap();
  }

  generateDefaultMap(): void {//MUST BE CALLED FIRST SO THE TILES BIND TO THE ELEMENT ONCE THEY ARE
    const newGrid: TileModel[][]=[]

    for (let i = 0; i < this.nbRows(); i++) {
      const row: TileModel[] = [];
      
      for (let j = 0; j < this.nbColumns(); j++) {
        const defaultTile = new TileModel(i,j,0,TileType.PLAIN,AnimalType.EMPTY);
        row.push(defaultTile);
      }
      newGrid.push(row);
    }
    this.mapGrid.set(newGrid)
  }

  generateRandomMap(): void {
    const newGrid: TileModel[][]=[]

    for (let i = 0; i < this.nbRows(); i++) {
      const row: TileModel[] = [];
      
      for (let j = 0; j < this.nbColumns(); j++) {
        let random1 = Math.floor(Math.random() * TileModel.tileTypeValues.length);
        const randomTile = new TileModel(i,j,0,TileModel.tileTypeValues[random1],AnimalType.EMPTY);
        row.push(randomTile);
      }
      newGrid.push(row);
    }
    this.mapGrid.set(newGrid);
  }

  loadMapFromBackend(data : GameDTO): void{
    this.nbRows.set(data.mapgrid.length)
    this.nbColumns.set(data.mapgrid[0].length)
    console.log("map size: "+data.mapgrid.length+";"+data.mapgrid[0].length)
    const loadedMap:TileModel[][]=[]

    for(const row of data.mapgrid){ 
      const loadedRow: TileModel[] = [];

      for(const tile of row){
        const loadedTile = new TileModel(tile.i,tile.j,tile.tileScore,tile.type,tile.animal);
        loadedRow.push(loadedTile)
      }
      loadedMap.push(loadedRow)
    }
    this.mapGrid.set(loadedMap)
    console.log(data.mapgrid);//ATTRIBUTES MUST BE LOWERCASE (so not "mapGrid")
  }

  editTile(tileModel:TileModel): void {
    const newGrid: TileModel[][]=[]

    for (let i = 0; i < this.nbRows(); i++) {
      const row: TileModel[] = [];
      
      for (let j = 0; j < this.nbColumns(); j++) {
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
      if (temp.type==TileType.TREE || temp.type==TileType.PLAIN ) {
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
    else if (this.animalService.fishClicked()){      
      if (temp.type==TileType.WATER){
        return 5;
      }
      else if (temp.animal==AnimalType.FISH){
        return -2;
      }
    }else if (this.animalService.foxClicked()){
       if (temp.type==TileType.PLAIN){
        return 7;
      }
      else if (temp.animal==AnimalType.FOX){
        return -2;
      }
    }             
    return 0;
  }
  PlaceAnimalOnTile(temp:TileModel):void{
    if (this.animalService.bearClicked() && temp.animal==AnimalType.EMPTY && (temp.type==TileType.PLAIN || temp.type==TileType.TREE)){
      this.animalService.decrementOurs();
      this.animalService.setBearClicked(false);
      temp.animal=AnimalType.BEAR;
    }
    else if (this.animalService.fishClicked() && temp.animal==AnimalType.EMPTY && temp.type==TileType.WATER){
      this.animalService.decrementPoissons();
      this.animalService.setFishClicked(false);
      temp.animal=AnimalType.FISH;
    }
    else if (this.animalService.foxClicked() && temp.animal==AnimalType.EMPTY && (temp.type==TileType.PLAIN || temp.type==TileType.TREE)){
      this.animalService.decrementRenards();
      this.animalService.setFoxClicked(false);
      temp.animal=AnimalType.FOX;
    }
    return;
  }
  
  updateTotalScore(temp:TileModel): number {
    const grid = this.mapGrid?.();
    if (!grid) {
      this.gameService.score.set(0);
      return 0;
    }
    let sum = 0;
    const rMin = Math.max(0, temp.i - 2);
    const rMax = Math.min(this.nbRows() - 1, temp.i + 3);
    const cMin = Math.max(0, temp.j - 2);
    const cMax = Math.min(this.nbColumns() - 1, temp.j + 3);
    for (let r = rMin; r < rMax; r++) {
      for (let c = cMin; c < cMax; c++) {
        const cell = grid[r][c];
        if (cell && typeof cell.tileScore === 'number') sum += cell.tileScore;
      }
    }
    this.gameService.score.set(sum+this.gameService.score());
    return sum;
  }  
}
