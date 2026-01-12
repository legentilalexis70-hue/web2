import {UndoableCommand} from 'interacto';
import { TileModel } from '../models/tile-model';
import { MapService } from '../services/map-service';

export class MapCommand extends UndoableCommand{
  private mementoContent: TileModel[][]=[];
  //add score and things

  protected readonly mapService: MapService;

  public constructor(mapService:MapService){
    super()
    this.mapService = mapService;
    
  }

  protected override createMemento(): void {//executed before execution() ???
    this.mementoContent = Array.from(this.mapService.mapGrid());
  }

  protected execution(): void {
    this.redo()
  }
  
  public undo(): void {
    this.mapService.mapGrid.set(this.mementoContent);
    console.log("undo Tile")
  }
  
  public redo(): void {
    this.mapService.mapGrid.set(this.mementoContent);
    console.log("redo Tile")
  }
}