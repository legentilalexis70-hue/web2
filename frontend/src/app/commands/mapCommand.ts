import {UndoableCommand} from 'interacto';
import { TileModel } from '../models/tile-model';
import { MapService } from '../services/map-service';
import { GameService } from '../services/game-service';
import { AnimalService } from '../services/animal.service';

export interface Memento {
  mapGrid: TileModel[][];
  score: number;
  maxScore: number;
  previousMaxScore: number;
  turn: number;
  bearClicked: boolean;
  fishClicked: boolean;
  foxClicked: boolean;
  nombreours: number;
  nombrepoissons: number;
  nombrerenards: number;
}

export const createDefaultMemento = (): Memento => ({//default values
  mapGrid: [],
  score: 0,
  maxScore: 0,
  previousMaxScore: 0,
  turn: 0,
  bearClicked: false,
  fishClicked: false,
  foxClicked: false,
  nombreours: 0,
  nombrepoissons: -1,
  nombrerenards: -1
});

export class MapCommand extends UndoableCommand{
  protected mapService: MapService;
  private gameService: GameService;
  private animalService: AnimalService;
  tempI:number;
  tempJ:number;

  private mementoBefore:Memento=createDefaultMemento();
  private mementoAfter:Memento=createDefaultMemento();  



  public constructor(mapService:MapService,gameService:GameService, animalService:AnimalService,i:number,j:number){
    super()
    this.mapService = mapService;
    this.gameService = gameService;
    this.animalService = animalService;
    this.tempI=i;
    this.tempJ=j;
  }

  protected override createMemento(): void {//executed before execution() ???
    this.saveCurrentState(this.mementoBefore);
    //console.log("memento");
  }

  protected execution(): void {
    console.log("execution");
    let temp:TileModel=this.mapService.mapGrid()[this.tempI][this.tempJ];
    this.gameService.PlaceAnimalOnTile(temp);
    this.saveCurrentState(this.mementoAfter);
  }
  
  public undo(): void {
    this.loadState(this.mementoBefore);
    //console.log("undo Tile")
  }
  
  public redo(): void {
    this.loadState(this.mementoAfter);
    //console.log("redo Tile")
  }

  public saveCurrentState(memento: Memento){
    memento.mapGrid = structuredClone(this.mapService.mapGrid());
    
    memento.score = this.gameService.score();
    memento.maxScore = this.gameService.maxScore();
    memento.previousMaxScore = this.gameService.previousMaxScore();
    memento.turn = this.gameService.turn();
    
    memento.bearClicked = this.animalService.bearClicked();
    memento.fishClicked = this.animalService.fishClicked();
    memento.foxClicked = this.animalService.foxClicked();
    memento.nombreours = this.animalService.nombreours();
    memento.nombrepoissons = this.animalService.nombrepoissons();
    memento.nombrerenards = this.animalService.nombrerenards();
  }

  public loadState(memento: Memento) {
    this.mapService.mapGrid.set(memento.mapGrid);

    this.gameService.score.set(memento.score);
    this.gameService.maxScore.set(memento.maxScore);
    this.gameService.previousMaxScore.set(memento.previousMaxScore);
    this.gameService.turn.set(memento.turn);

    this.animalService.bearClicked.set(memento.bearClicked);
    this.animalService.fishClicked.set(memento.fishClicked);
    this.animalService.foxClicked.set(memento.foxClicked);
    this.animalService.nombreours.set(memento.nombreours);
    this.animalService.nombrepoissons.set(memento.nombrepoissons);
    this.animalService.nombrerenards.set(memento.nombrerenards);
  }
}