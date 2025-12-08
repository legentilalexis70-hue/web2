import {UndoableCommand} from 'interacto';
import { TileModel } from '../models/tile-model';
import { MapService } from '../services/map-service';

export class MapCommand extends UndoableCommand{
  private mementoContent: TileModel[][]=[];
  protected readonly mapService: MapService;

  public constructor(mapService:MapService){
    super()
    this.mapService = mapService;
    
  }

  protected override createMemento(): void {
    this.mementoContent = Array.from(this.mapService.mapGrid());
  }

  protected execution(): void {
    this.mementoContent;
    this.redo()
  }
  
  public undo(): void {
    console.log("undo Tile")
  }
  
  public redo(): void {
    console.log("redo Tile")
  }
}