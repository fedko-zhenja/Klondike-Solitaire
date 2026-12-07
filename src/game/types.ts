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

export type WasteDragItem = {
  type: "waste-card";
  card: TCard;
};

export type ColumnDragItem = {
  type: "column-card";
  card: TCard;
  cardIndex: number;
  cardColumnIndex: number;
  isLastCardInColumn: boolean;
  movingCards: TCard[];
};

export type FoundationDragItem = {
  type: "foundation-card";
  card: TCard;
  cardColumnIndex: number;
};

export type DragItem = WasteDragItem | ColumnDragItem | FoundationDragItem; // переименовать DragItems
