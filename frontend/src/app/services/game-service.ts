import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  score = signal<number>(0);
  maxScore = signal<number>(0);
  turn = signal<number>(0);
  username = signal<String>("defaultUsername");

  constructor() {
    effect(() => {
      // Cette ligne s'exécutera à chaque fois que score change
      const currentScore = this.score();
      let s = 0;
      let i = 0;
      while (s<=currentScore) {
        i++;
        s = s + 8*i
      }
      this.turn.set(i);
      this.maxScore.set(s);
  });
  }

}
