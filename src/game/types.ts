import type { cardRanks, cardSuits } from "./data";

export type TSuit = (typeof cardSuits)[number];
export type TRank = (typeof cardRanks)[number];

export type TCard = {
  suit: TSuit;
  rank: TRank;
  id: string;
  isFaceUp: boolean;
};

export type TGameState = {
  wasteDeck: TCard[];
  stockDeck: TCard[];
  columns: TCard[][];
  foundationsColumns: TCard[][];
};
