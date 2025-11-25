import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-undo-redo',
  imports: [],
  templateUrl: './undo-redo.html',
  styleUrl: './undo-redo.css'
})
export class UndoRedo {
  private router = inject(Router);

  endGame(){
    this.router.navigate(['/menu']);
  }

}
