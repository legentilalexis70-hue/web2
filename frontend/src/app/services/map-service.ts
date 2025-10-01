import { Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MapService {
  nbRows: number = 8;
  nbColumns: number = 8;
}
