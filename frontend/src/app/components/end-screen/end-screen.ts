import { Component, computed, inject, Signal } from '@angular/core';
import { GameService } from '../../services/game-service';
import { AnimalService } from '../../services/animal.service';

@Component({
  selector: 'app-end-screen',
  imports: [],
  templateUrl: './end-screen.html',
  styleUrl: './end-screen.css'
})
export class EndScreen {
  private gameService = inject(GameService);
  private animalService = inject(AnimalService);

  isVisible: Signal<any> = computed(() => {
    return this.animalService.nombreours()==0 && this.animalService.nombrepoissons()==0 && this.animalService.nombrerenards()==0;
  });

  username: Signal<any> = computed(() => {
    return this.gameService.username();
  });

  score: Signal<any> = computed(() => {
    return this.gameService.score();
  });

  menu(){
    this.gameService.endGame()
  }

}
