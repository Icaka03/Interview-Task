export interface Game {
  id: number;
  name: string;
  provider: string;
  image: string;
  lines: string;
  volatility: string;
}

export interface GamesResponse {
  games: Game[];
  providers: string[];
}

export interface FilterOptions {
  provider?: string;
  search?: string;
}

export interface RawData {
  game_list: {
    [key: string]: {
      id: number;
      name: string;
      vendor_code: string;
      img_primary: string;
      lines: string;
      volatility: string;
    };
  };
}

export interface Providers {
  name: string[];
}
