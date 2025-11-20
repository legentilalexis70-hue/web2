import { Injectable,signal} from '@angular/core';
import { TileModel,TileType,AnimalType, GameDTO } from '../models/tile-model';


@Injectable({
  providedIn: 'root'
})
export class MapService {
  nbRows = signal<number>(8);
  nbColumns = signal<number>(8);
  mapName =signal<String>("defaultMapName");
  mapGrid = signal<TileModel[][]>([]);

  generateDefaultMap(): void {//MUST BE CALLED FIRST SO THE TILES BIND TO THE ELEMENT ONCE THEY ARE SPAWNED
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
   
}
