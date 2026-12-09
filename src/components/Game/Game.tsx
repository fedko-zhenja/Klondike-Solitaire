import { useState, useCallback } from "react";
import { Column } from "../Column/Column";
import { StockCard } from "../StockCard/StockCard";
import { WasteCard } from "../WasteCard/WasteCard";
import { FoundationColumn } from "../FoundationColumn/FoundationColumn";
import { CustomDragLayer } from "../CustomDragLayer/CustomDragLayer";
import { createDeck, createNewGameState, openCard, areAllFoundationColumnsFull, canMoveCardToColumn, canMoveCardToFoundationColumn } from "../../game/helper";
import type { TCard } from "../../game/types";
import { GameProvider } from "../../context/GameProvider";
import "./Game.css";

export const Game = () => {
  const [deck] = useState(createDeck);
  const [initialGameState] = useState(() => createNewGameState(deck));
  const [wasteDeck, setWasteDeck] = useState<TCard[]>(initialGameState.wasteDeck);
  const [stockDeck, setStockDeck] = useState<TCard[]>(initialGameState.stockDeck);
  const [columns, setColumns] = useState<TCard[][]>(initialGameState.columns);
  const [foundationColumns, setFoundationColumns] = useState<TCard[][]>(initialGameState.foundationsColumns);
  const isGameWon = areAllFoundationColumnsFull(foundationColumns);

  const startNewGame = useCallback(() => {
    const newGameState = createNewGameState(deck);

    setStockDeck(newGameState.stockDeck);
    setColumns(newGameState.columns);
    setWasteDeck(newGameState.wasteDeck);
    setFoundationColumns(newGameState.foundationsColumns);
  }, [deck]);

  const moveTopCardFromStockToWaste = useCallback(() => {
    if (stockDeck.length === 0) {
      return;
    }

    const lastCard = stockDeck[stockDeck.length - 1];
    const openedCard = openCard(lastCard);

    setWasteDeck((prev) => [...prev, openedCard]);
    setStockDeck((prev) => prev.slice(0, prev.length - 1));
  }, [stockDeck]);

  const moveTopCardFromWasteToStock = useCallback((card: TCard) => {
    setWasteDeck((prev) => prev.slice(0, -1));
    setStockDeck((prev) => [...prev, { ...card, isFaceUp: false }]);
  }, []);

  const moveAllCardsFromWasteToStock = useCallback(() => {
    const closedCards = [...wasteDeck].reverse().map((card) => ({
      ...card,
      isFaceUp: false,
    }));

    setStockDeck(closedCards);
    setWasteDeck([]);
  }, [wasteDeck]);

  const onDropCardFromWasteToColumn = useCallback((card: TCard, targetColumnIndex: number) => {
    setWasteDeck((prev) => prev.filter((item) => item.id !== card.id));

    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === targetColumnIndex) {
          return [...column, card];
        }

        return column;
      }),
    );
  }, []);

  const handleCanMoveCardToColumn = useCallback(
    (card: TCard, targetColumnIndex: number) => {
      return canMoveCardToColumn(card, targetColumnIndex, columns);
    },
    [columns],
  );

  const onDropCardFromColumnToOtherColumn = useCallback((movingCards: TCard[], cardIndex: number, sourceColumnIndex: number, targetColumnIndex: number) => {
    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === sourceColumnIndex) {
          const newColumn = column.slice(0, cardIndex);
          if (newColumn.length === 0) return newColumn;

          const lastIndex = newColumn.length - 1;

          const updatedLastCard = openCard(newColumn[lastIndex]);

          return [...newColumn.slice(0, lastIndex), updatedLastCard];
        } else if (index === targetColumnIndex) {
          return [...column, ...movingCards];
        }
        return column;
      }),
    );
  }, []);

  const handleCanMoveCardToFoundationColumn = useCallback(
    (card: TCard, targetColumnIndex: number) => {
      return canMoveCardToFoundationColumn(card, targetColumnIndex, foundationColumns);
    },
    [foundationColumns],
  );

  const onDropCardFromWasteToFoundationColumn = useCallback((card: TCard, targetColumnIndex: number) => {
    setWasteDeck((prev) => prev.filter((item) => item.id !== card.id));

    setFoundationColumns((prev) =>
      prev.map((column, index) => {
        if (index === targetColumnIndex) {
          return [...column, card];
        } else {
          return column;
        }
      }),
    );
  }, []);

  const onDropCardFromColumnToFoundationColumn = useCallback((card: TCard, sourceColumnIndex: number, targetColumnIndex: number) => {
    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === sourceColumnIndex) {
          const newColumn = column.filter((item) => item.id !== card.id);
          if (newColumn.length === 0) return newColumn;
          const lastIndex = newColumn.length - 1;
          const updatedLastCard = openCard(newColumn[lastIndex]);
          return [...newColumn.slice(0, lastIndex), updatedLastCard];
        } else {
          return column;
        }
      }),
    );

    setFoundationColumns((prev) => {
      const newFoundationsColumns = prev.map((column, index) => {
        if (index === targetColumnIndex) {
          return [...column, card];
        }

        return column;
      });

      return newFoundationsColumns;
    });
  }, []);

  const onDropCardFromFoundationColumnToColumn = useCallback((card: TCard, sourceColumnIndex: number, targetColumnIndex: number) => {
    setFoundationColumns((prev) =>
      prev.map((column, index) => {
        if (index === sourceColumnIndex) {
          return column.filter((item) => item.id !== card.id);
        } else {
          return column;
        }
      }),
    );

    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === targetColumnIndex) {
          return [...column, card];
        }

        return column;
      }),
    );
  }, []);

  const onDropCardFromFoundationColumnToFoundationColumn = useCallback((card: TCard, sourceColumnIndex: number, targetColumnIndex: number) => {
    setFoundationColumns((prev) =>
      prev.map((column, index) => {
        if (index === sourceColumnIndex) {
          return column.filter((item) => item.id !== card.id);
        }

        if (index === targetColumnIndex) {
          return [...column, card];
        }

        return column;
      }),
    );
  }, []);

  return (
    <GameProvider
      value={{
        moveTopCardFromStockToWaste,
        onDropCardFromWasteToColumn,
        canMoveCardToColumn: handleCanMoveCardToColumn,
        onDropCardFromColumnToOtherColumn,
        onDropCardFromWasteToFoundationColumn,
        onDropCardFromColumnToFoundationColumn,
        onDropCardFromFoundationColumnToColumn,
        onDropCardFromFoundationColumnToFoundationColumn,
        canMoveCardToFoundationColumn: handleCanMoveCardToFoundationColumn,
      }}
    >
      <div className="game-wrapper">
        <div className="game-controls">
          <button className="game-controls__new-game" type="button" onClick={startNewGame}>
            New Game
          </button>
        </div>
        <div className={isGameWon ? "game-won" : ""}>{isGameWon ? "WIN!" : ""}</div>
        <div className="game">
          <div className="game__top">
            <div className="game__deck">
              <div className="game__stock">
                {stockDeck.map((card) => (
                  <StockCard key={card.id} />
                ))}

                {stockDeck.length ? (
                  ""
                ) : (
                  <div className="game__stock_restart-btn" onClick={moveAllCardsFromWasteToStock}>
                    ↻
                  </div>
                )}
              </div>

              <div className="game__waste">
                {wasteDeck.map((card, index) => (
                  <WasteCard key={card.id} card={card} moveTopCardFromWasteToStock={index === wasteDeck.length - 1 ? moveTopCardFromWasteToStock : undefined} />
                ))}
              </div>
            </div>

            <div className="game__foundations">
              {foundationColumns.map((column, index) => (
                <FoundationColumn key={index} targetColumnIndex={index} cards={column} />
              ))}
            </div>
          </div>

          <div className="game__bottom">
            <div className="game__tableau">
              {columns.map((column, index) => (
                <Column key={index} targetColumnIndex={index} cards={column} />
              ))}
            </div>
          </div>
        </div>
        <CustomDragLayer />
      </div>
    </GameProvider>
  );
};
