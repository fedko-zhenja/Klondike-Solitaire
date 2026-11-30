import type { ReactNode } from "react";
import { GameContext } from "./GameContext";
import type { GameContextType } from "./GameContext";

export function GameProvider({ children, value }: { children: ReactNode; value: GameContextType }) {
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
