import { Routes } from '@angular/router';
import { Game } from './components/game/game';
import { Menu } from './components/menu/menu';

export const routes: Routes = [
  { path: '',
    redirectTo: 'menu',
    pathMatch: 'full'
  },
  {
    path: 'game',
    component: Game,
    title: 'game'
  },
  {
    path: 'menu',
    component: Menu,
    title: 'menu'
  }
];
