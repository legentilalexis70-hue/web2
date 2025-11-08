import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  score = signal<number>(0);
  maxScore = signal<number>(0);
  turn = signal<number>(0);
  username = signal<String>("defaultUsername");
}
