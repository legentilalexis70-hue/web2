import { Component, inject, Signal, computed } from '@angular/core';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-circular-progress-bar',
  imports: [],
  templateUrl: './circular-progress-bar.html',
  styleUrl: './circular-progress-bar.css'
})
export class CircularProgressBar {
  private gameService=inject(GameService);

  progressPercentage:Signal<any>=computed(() => {
    return ((this.gameService.score()-this.gameService.previousMaxScore())/(this.gameService.maxScore()-this.gameService.previousMaxScore())*100)+"%";
  });

  text:Signal<any>=computed(() => {
    return "Score:<br>"+this.gameService.score()+"/"+this.gameService.maxScore()+"<br>Turn #"+this.gameService.turn();
  });  
}
