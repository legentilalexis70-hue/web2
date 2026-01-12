import { Component, computed, inject, Signal } from '@angular/core';
import { GameService } from '../../services/game-service';
import { AnimalService } from '../../services/animal.service';
import { UndoHistory } from 'interacto';

@Component({
  selector: 'app-end-screen',
  imports: [],
  templateUrl: './end-screen.html',
  styleUrl: './end-screen.css'
})
export class EndScreen {
  private gameService = inject(GameService);
  private animalService = inject(AnimalService);
  private undoHistory = inject(UndoHistory);

  isVisible: Signal<any> = computed(() => {
    return this.gameService.endGameClicked() || (this.animalService.nombreours()==0 && this.animalService.nombrepoissons()==0 && this.animalService.nombrerenards()==0);
  });

  username: Signal<any> = computed(() => {
    return this.gameService.username();
  });

  score: Signal<any> = computed(() => {
    return this.gameService.score();
  });

  menu(){
    this.undoHistory.clear();
    this.gameService.endGame();
  }
}
