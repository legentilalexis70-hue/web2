import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-undo-redo',
  imports: [],
  templateUrl: './undo-redo.html',
  styleUrl: './undo-redo.css'
})
export class UndoRedo {
  private gameService = inject(GameService);


  endGame(){
    this.gameService.endGame();
  }

}
