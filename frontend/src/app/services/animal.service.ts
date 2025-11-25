import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AnimalService {
  bearClicked = signal<boolean>(false);
  fishClicked = signal<boolean>(false);
  foxClicked = signal<boolean>(false);

  setBearClicked(v: boolean) { this.bearClicked.set(v); }
  setFishClicked(v: boolean) { this.fishClicked.set(v); }
  setFoxClicked(v: boolean) { this.foxClicked.set(v); }
}