import { Component,input,computed,Signal,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapService } from '../../services/map-service';

@Component({
  selector: 'app-tile',
  imports: [CommonModule],
  templateUrl: './tile.html',
  styleUrl: './tile.css'
})
export class Tile {
  private mapService = inject(MapService);

  i = input.required<number>();
  j = input.required<number>();
  tileWidth:number=150//in iso view height is half the width
  tileSpacing:number=2

  tilePosition: Signal<any>=computed(() => {//any because it is an object we create, not an exiting type
    let offsetLeft:number=(this.mapService.nbRows-1)*(this.tileWidth/2+this.tileSpacing)//if not here coordinates (0,0) will be in top left and tiles on it left will be off screen so we correct that
    //(this.mapService.nbRows-1)because in iso view a line correspond to half a width to shift left
    offsetLeft//avoid npm complaining because value not used

    let offsetCenterScreen:number=(window.innerWidth/2)-(this.tileWidth/2)
    return {
      'position': 'absolute',
      'top': (this.i()+this.j())*(this.tileWidth/4+this.tileSpacing)+'px',//convert matrix coordinates to isometric ones
      'left': (-this.i()+this.j())*(this.tileWidth/2+this.tileSpacing)+offsetCenterScreen+'px'
    }
  })
}
