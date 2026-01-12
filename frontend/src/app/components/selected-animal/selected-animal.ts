import { Component, effect, inject } from '@angular/core';
import { AnimalService } from '../../services/animal.service';

@Component({
  selector: 'app-selected-animal',
  imports: [],
  templateUrl: './selected-animal.html',
  styleUrl: './selected-animal.css'
})
export class SelectedAnimal {
  private animalService:AnimalService= inject(AnimalService);

  currentSrc:string="";

  constructor(){
    
    effect(()=>{
      if(this.animalService.bearClicked() && this.animalService.nombreours()!=0){
        this.currentSrc="bear.svg"
      }else if(this.animalService.fishClicked() && this.animalService.nombrepoissons()!=0){
        this.currentSrc="fish.svg"
      }else if(this.animalService.foxClicked() && this.animalService.nombrerenards()!=0){
        this.currentSrc="fox.svg"
      }else{
        this.currentSrc=""
      }
    })
  }
}
