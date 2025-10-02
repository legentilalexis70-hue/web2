import { Injectable,signal} from '@angular/core';

enum MapTile {
  PLAIN = 'plain',
  TREE = 'tree',
  WATER = 'water',
}

@Injectable({
  providedIn: 'root'
})
export class MapService {
  nbRows: number = 10;
  nbColumns: number = 10;
  mapGrid = signal<MapTile[][]>([]);
  
  private availableTiles: MapTile[] = [MapTile.PLAIN, MapTile.TREE, MapTile.WATER];

  generateRandomMap(): void {
    const newGrid: MapTile[][]=[]

    for (let i = 0; i < this.nbRows; i++) {
      const row: MapTile[] = [];
      
      for (let j = 0; j < this.nbColumns; j++) {
        const randomIndex = Math.floor(Math.random() * this.availableTiles.length);
        const randomTile = this.availableTiles[randomIndex];
        row.push(randomTile);
      }
      newGrid.push(row);
    }
    this.mapGrid.set(newGrid)
  }
   
}
