import { createContext, useContext } from "react";
import type { TCard } from "../game/types";

export interface GameContextType {
  moveTopCardFromStockToWaste: () => void;
  onDropCardFromWasteToColumn: (card: TCard, targetColumnIndex: number) => void;
  canMoveCardToColumn: (card: TCard, targetColumnIndex: number) => boolean;
  onDropCardFromColumnToOtherColumn: (movingCards: TCard[], cardIndex: number, sourceColumnIndex: number, targetColumnIndex: number) => void;
  onDropCardFromWasteToFoundationColumn: (card: TCard, targetColumnIndex: number) => void;
  onDropCardFromColumnToFoundationColumn: (card: TCard, sourceColumnIndex: number, targetColumnIndex: number) => void;
  onDropCardFromFoundationColumnToColumn: (card: TCard, sourceColumnIndex: number, targetColumnIndex: number) => void;
  onDropCardFromFoundationColumnToFoundationColumn: (card: TCard, sourceColumnIndex: number, targetColumnIndex: number) => void;
  canMoveCardToFoundationColumn: (card: TCard, targetColumnIndex: number) => boolean;
}

export const GameContext = createContext<GameContextType | undefined>(undefined);

export function useGameContext() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGameContext must be used within GameProvider");
  }
  return context;
}
