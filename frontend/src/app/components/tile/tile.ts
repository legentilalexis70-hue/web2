import { Component,input,computed,Signal,inject, effect} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapService } from '../../services/map-service';

@Component({
  selector: 'app-tile',
  imports: [CommonModule],
  templateUrl: './tile.html',
  styleUrl: './tile.css'
})
export class Tile {
  private mapService=inject(MapService)
  i = input.required<number>();
  j = input.required<number>();
  currentSrc:string=""
  tileWidth:number=150//in iso view height is half the width
  tileSpacing:number=2

  tilePosition: Signal<any>=computed(() => {//any because it is an object we create, not an exiting type
    return {
      'position': 'absolute',
      'top': (this.i()+this.j())*(this.tileWidth/4+this.tileSpacing)+'px',//convert matrix coordinates to isometric ones
      'left': (-this.i()+this.j()-1)*(this.tileWidth/2+this.tileSpacing)+'px'//-1 because we want half the (0,0) tile to be in top left of container so we do half a width shift left
    }
  })

  constructor(){
    effect(()=>{
      this.currentSrc=this.mapService.mapGrid()[this.i()][this.j()]+".svg"
    })
  }
}
