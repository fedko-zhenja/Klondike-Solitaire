import { createContext, useContext, ReactNode } from "react";
import type { TCard } from "./helper";

interface GameContextType {
  wasteDeck: TCard[];
  stockDeck: TCard[];
  columns: TCard[][];
  foundationsColumns: TCard[][];
  isGameWon: boolean;
  setWasteDeck: (value: TCard[] | ((prev: TCard[]) => TCard[])) => void;
  setStockDeck: (value: TCard[] | ((prev: TCard[]) => TCard[])) => void;
  setColumns: (value: TCard[][] | ((prev: TCard[][]) => TCard[][])) => void;
  setFoundationsColumns: (value: TCard[][] | ((prev: TCard[][]) => TCard[][])) => void;
  setIsGameWon: (value: boolean) => void;
  stockCardClick: () => void;
  handleRestartStockDeck: () => void;
  onDropCardFromWasteToColumn: (card: TCard, columnIndex: number) => void;
  canMoveCardToColumn: (card: TCard, columnIndex: number) => boolean;
  onDropCardFromColumnToOtherColumn: (movingCards: TCard[], cardIndex: number, cardColumnIndex: number, columnIndex: number) => void;
  handleCanMoveCardToFoundationColumn: (card: TCard, columnIndex: number) => boolean;
  onDropCardFromWasteToFoundationColumn: (card: TCard, columnIndex: number) => void;
  onDropCardFromColumnToFoundationColumn: (card: TCard, cardColumnIndex: number, columnIndex: number) => void;
  onDropCardFromFoundationColumnToColumn: (card: TCard, cardColumnIndex: number, columnIndex: number) => void;
  canMoveCardToFoundationColumn: (card: TCard, columnIndex: number) => boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function useGameContext() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGameContext must be used within GameProvider");
  }
  return context;
}

export function GameProvider({ children, value }: { children: ReactNode; value: GameContextType }) {
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
