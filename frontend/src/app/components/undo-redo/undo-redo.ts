import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game-service';
import { UndoHistory } from 'interacto';

@Component({
  selector: 'app-undo-redo',
  imports: [],
  templateUrl: './undo-redo.html',
  styleUrl: './undo-redo.css'
})
export class UndoRedo {
  private gameService = inject(GameService);
  private undoHistory = inject(UndoHistory);

  undo(){
    this.undoHistory.undo();
  }

  redo(){
    this.undoHistory.redo();
  }

  endGame(){
    this.gameService.endGameClicked.set(true);
  }

}
