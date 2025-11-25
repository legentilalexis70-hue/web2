import { Component,input,inject, effect, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapService } from '../../services/map-service';
import { TileModel,AnimalType } from '../../models/tile-model';


@Component({
  selector: 'app-tile',
  imports: [CommonModule],
  templateUrl: './tile.html',
  styleUrl: './tile.css'
})
export class Tile {
  private mapService=inject(MapService);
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
      'left': (-this.iAngularFor()+this.jAngularFor()-1+droite)*(this.tileWidth/2+this.tileSpacing)+'px'//-1 because we want half the (0,0) tile to be in top left of container so we do half a width shift left
    }
  }

  constructor(){
    
    effect(()=>{

      //CHANGE PICTURE
      let temp:TileModel=this.mapService.mapGrid()[this.iAngularFor()][this.jAngularFor()];
      if (temp.animal==AnimalType.EMPTY){
        this.currentSrc=temp.type+".svg"
      }else{
        this.currentSrc=temp.animal+".svg"
      }

      //CHANGE SCORE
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
      }
      else if ((Math.max(di, dj) <= 2)) {
        this.currentTileScore.set(this.mapService.computeTileScoreNeighboor(temp));
      }
      this.hover = (Math.max(di, dj) <= 2) && this.currentTileScore()>0;//hover effect only if tile score >0
    });

  }
  // handlers appelés depuis le template
  onMouseEnter() { this.mapService.setHovered(this.iAngularFor(), this.jAngularFor()); }
  onMouseLeave() { this.mapService.setHovered(null); }
}
