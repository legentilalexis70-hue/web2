import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AnimalService {
  bearClicked = signal<boolean>(false);
  fishClicked = signal<boolean>(false);
  foxClicked = signal<boolean>(false);
  nombreours = signal<number>(0);
  nombrepoissons = signal<number>(-1);
  nombrerenards = signal<number>(-1);

  setBearClicked(v: boolean) { this.bearClicked.set(v); }
  setFishClicked(v: boolean) { this.fishClicked.set(v); }
  setFoxClicked(v: boolean) { this.foxClicked.set(v); }
  incrementAnimals(): void {
    this.nombreours.set(this.nombreours() + 1);
    this.nombrepoissons.set(this.nombrepoissons() + 1);
    this.nombrerenards.set(this.nombrerenards() + 1);
  }
  decrementOurs(): void {
    this.nombreours.set(this.nombreours() - 1);
  }
  decrementPoissons(): void {
    this.nombrepoissons.set(this.nombrepoissons() - 1);
  }
  decrementRenards(): void {
    this.nombrerenards.set(this.nombrerenards() - 1);
  }
}