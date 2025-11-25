import { Component,input,computed,Signal,inject, effect} from '@angular/core';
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
  currentTileScore=0;
  tileWidth:number=170//in iso view height is half the width
  tileSpacing:number=2

  tilePosition: Signal<any>=computed(() => {//any because it is an object we create, not an exiting type
    return {
      'position': 'absolute',
      'top': (this.iAngularFor()+this.jAngularFor())*(this.tileWidth/4+this.tileSpacing)+'px',//convert matrix coordinates to isometric ones
      'left': (-this.iAngularFor()+this.jAngularFor()-1)*(this.tileWidth/2+this.tileSpacing)+'px'//-1 because we want half the (0,0) tile to be in top left of container so we do half a width shift left
    }
  })

  constructor(){
    
    effect(()=>{

      //CHANGE PICTURE
      let temp:TileModel=this.mapService.mapGrid()[this.iAngularFor()][this.jAngularFor()];//if we load a map with less than desired dimensions (e.g. 1*1 test map), there will be no tile at (iAngularFor,jAngularFor)
      if (temp.animal==AnimalType.EMPTY){
        this.currentSrc=temp.type+".svg"//if no animal just display terrain
      }else{
        this.currentSrc=temp.animal+".svg"
      }
      
      //CHANGE SCORE
      this.currentTileScore=temp.tileScore;
    })

  }
}
