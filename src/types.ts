export interface GameConfig {
  speed: number;
  gravity: number;
  spawnRate: number;
  primaryColor: string;
}

export interface GameObject {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface Player {
  x: number;
  y: number;
  vy: number;
  width: number;
  height: number;
}
