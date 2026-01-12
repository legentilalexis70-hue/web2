import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AnimalService {
  bearClicked = signal<boolean>(false);
  fishClicked = signal<boolean>(false);
  foxClicked = signal<boolean>(false);
  nombreours = signal<number>(0);
  nombrepoissons = signal<number>(-1);
  nombrerenards = signal<number>(-1);
  deselectAll(){this.bearClicked.set(false);this.fishClicked.set(false);this.foxClicked.set(false);}
  selectBear() { this.deselectAll(); this.bearClicked.set(true); }
  selectFish() { this.deselectAll(); this.fishClicked.set(true); }
  selectFox() { this.deselectAll(); this.foxClicked.set(true); }
  
  incrementAnimals(): void {
    this.nombreours.set(this.nombreours() + 1);
    this.nombrepoissons.set(this.nombrepoissons() + 1);
    this.nombrerenards.set(this.nombrerenards() + 1);
  }
  decrementOurs(): void {
    if(this.nombreours()-1==0){//checking before because changing nombreOurs triggers signal events
      this.deselectAll();
    }
    this.nombreours.set(this.nombreours() - 1);   
  }
  decrementPoissons(): void {
    if(this.nombrepoissons()-1==0){
      this.deselectAll();
    }
    this.nombrepoissons.set(this.nombrepoissons() - 1);
  }
  decrementRenards(): void {
    if(this.nombrerenards()-1==0){
      this.deselectAll();
    }
    this.nombrerenards.set(this.nombrerenards() - 1);
  }
}