
export enum TileType {
  PLAIN = 'plain',
  TREE = 'tree',
  WATER = 'water'   
}

export enum AnimalType{
    EMPTY = 'empty',
    BEAR = 'bear',
    FISH = 'fish',
    FOX = 'fox'
}

export class TileModel {
    static tileTypeValues: TileType[] = Object.values(TileType) as TileType[];
    static animalTypeValues: AnimalType[] = Object.values(AnimalType) as AnimalType[];

    constructor(
        public i:number=0,
        public j:number=0,
        public tileScore:number=0,
        public type:TileType=TileType.PLAIN,
        public animal:AnimalType=AnimalType.EMPTY
    ){}
}

export interface GameDTO {
    name: string;
    mapgrid: Array<Array<TileModel>>;
    score: number;
    turn: number;
}
