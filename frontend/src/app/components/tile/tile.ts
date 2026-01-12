import { Component,input,inject, effect, signal, ElementRef, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapService } from '../../services/map-service';
import { TileModel,AnimalType, TileType } from '../../models/tile-model';
import { AnimalService } from '../../services/animal.service';
import { InteractoModule } from 'interacto-angular';
import { Bindings, UndoHistory } from 'interacto';
import { MapCommand } from '../../commands/mapCommand';
import { GameService } from '../../services/game-service';


@Component({
  selector: 'app-tile',
  imports: [CommonModule, InteractoModule],
  templateUrl: './tile.html',
  styleUrl: './tile.css'
})
export class Tile{
  @ViewChild("tile")
  private tileElement!: ElementRef<HTMLButtonElement>;


  private mapService=inject(MapService);
  private gameService=inject(GameService);
  private animalService=inject(AnimalService);
  private bindings = inject(Bindings<UndoHistory>);
  iAngularFor = input.required<number>();//these are NOT the tile coordinates //tiles coordinates stored in tile-model
  jAngularFor = input.required<number>();
  currentSrc:string=""
  currentTileScore=signal<number>(0);
  tileWidth:number=170//in iso view height is half the width
  tileSpacing:number=2
  hover = false;

  tilePosition(haut:number=0, droite:number=0){//any because it is an object we create, not an exiting type
    return {
      'position': 'absolute',
      'top': (this.iAngularFor()+this.jAngularFor()+haut)*(this.tileWidth/4+this.tileSpacing)+'px',//convert matrix coordinates to isometric ones
      'left': (-this.iAngularFor()+this.jAngularFor()-1+droite)*(this.tileWidth/2+this.tileSpacing)+'px',//-1 because we want half the (0,0) tile to be in top left of container so we do half a width shift left
      'clip-path': 'polygon(50% 0%, 100% 40%, 100% 60%, 50% 100%, 0% 60%, 0% 40%)'//custom button hitbox because else the tile selection is bad (we can select the 2 tiles under the hovered one if cursor on the bottom half)
    }
  }

  constructor(){
    
    effect(()=>{

      //CHANGE PICTURE
      let temp:TileModel=this.mapService.mapGrid()[this.iAngularFor()][this.jAngularFor()];//if we load a map with less than desired dimensions (e.g. 1*1 test map), there will be no tile at (iAngularFor,jAngularFor)
      if (temp.animal==AnimalType.EMPTY){
        this.currentSrc=temp.type+".svg"//if no animal just display terrain
      }else{
        this.currentSrc=temp.animal+".svg"
      }

      this.currentTileScore.set(temp.tileScore);//this.mapService.computeTileScore(temp);

    })

    effect(() => {
      const h = this.mapService.hovered(); 
      let temp:TileModel=this.mapService.mapGrid()[this.iAngularFor()][this.jAngularFor()];
      if (!h) {
        this.hover = false;
        return;
      }
      const hi = h[0], hj = h[1];
      const di = Math.abs(this.iAngularFor() - hi);
      const dj = Math.abs(this.jAngularFor() - hj);
      if (Math.max(di, dj) == 0){
        this.currentTileScore.set(this.mapService.computeTileScore(temp));
        temp.tileScore=this.currentTileScore();
      }
      else if (this.animalService.bearClicked()) {
        if ((Math.max(di, dj) <= 2)) {
          this.currentTileScore.set(this.mapService.computeTileScoreNeighboor(temp));
          temp.tileScore=this.currentTileScore();
          this.hover = (Math.max(di, dj) <= 2) && this.currentTileScore()>0;
        }
        else{
          temp.tileScore=0;
          this.hover = false;
        }
      }
      else if (this.animalService.fishClicked() || this.animalService.foxClicked()) {
        if ((Math.max(di, dj) <= 1)) {
          this.currentTileScore.set(this.mapService.computeTileScoreNeighboor(temp));
          temp.tileScore=this.currentTileScore();
          this.hover = (Math.max(di, dj) <= 1) && this.currentTileScore()>0;
        }
        else{
          temp.tileScore=0;
          this.hover = false;
        }
      }      
    });

  }

  onMouseEnter() {
    this.mapService.setHovered(this.iAngularFor(), this.jAngularFor());
  }
  onMouseLeave() {
    this.mapService.setHovered(null);
  }

  ngAfterViewInit(): void {
    this.bindings.clickBinder().toProduce(()=>new MapCommand(this.mapService,this.gameService,this.animalService,this.iAngularFor(),this.jAngularFor())).onDynamic(this.tileElement).when(()=>{
      let temp:TileModel=this.mapService.mapGrid()[this.iAngularFor()][this.jAngularFor()];
      return temp.animal==AnimalType.EMPTY &&(//spawn conditions
      (this.animalService.bearClicked() && (temp.type==TileType.PLAIN || temp.type==TileType.TREE))
      ||(this.animalService.fishClicked() && temp.type==TileType.WATER)
      ||(this.animalService.foxClicked() && (temp.type==TileType.PLAIN || temp.type==TileType.TREE))
      )
    }
    ).bind();
  }

}
