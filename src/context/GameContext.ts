import { createContext, useContext } from "react";
import type { TCard } from "../game/types";

export interface GameContextType {
  stockCardClick: () => void;
  onDropCardFromWasteToColumn: (card: TCard, columnIndex: number) => void;
  canMoveCardToColumn: (card: TCard, columnIndex: number) => boolean;
  onDropCardFromColumnToOtherColumn: (movingCards: TCard[], cardIndex: number, cardColumnIndex: number, columnIndex: number) => void;
  onDropCardFromWasteToFoundationColumn: (card: TCard, columnIndex: number) => void;
  onDropCardFromColumnToFoundationColumn: (card: TCard, cardColumnIndex: number, columnIndex: number) => void;
  onDropCardFromFoundationColumnToColumn: (card: TCard, cardColumnIndex: number, columnIndex: number) => void;
  onDropCardFromFoundationColumnToFoundationColumn: (card: TCard, cardColumnIndex: number, columnIndex: number) => void;
  canMoveCardToFoundationColumn: (card: TCard, columnIndex: number) => boolean;
}

export const GameContext = createContext<GameContextType | undefined>(undefined);

export function useGameContext() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGameContext must be used within GameProvider");
  }
  return context;
}
