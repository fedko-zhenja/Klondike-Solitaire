import { useState, useCallback } from "react";
import { Column } from "../Column/Column";
import { StockCard } from "../StockCard/StockCard";
import { WasteCard } from "../WasteCard/WasteCard";
import { FoundationsColumns } from "../FoundationsColumns/FoundationsColumns";
import { CustomDragLayer } from "../CustomDragLayer/CustomDragLayer";
import { createDeck, createNewGameState, openCard, isWin, canMoveCardToColumn, canMoveCardToFoundationColumn } from "../../game/helper";
import type { TCard } from "../../game/types";
import { GameProvider } from "../../context/GameProvider";
import "./Game.css";

export interface ICard {
  name: string;
}

export const Game = () => {
  const [deck] = useState(createDeck);
  const [initialGameState] = useState(() => createNewGameState(deck));
  const [wasteDeck, setWasteDeck] = useState<TCard[]>(initialGameState.wasteDeck);
  const [stockDeck, setStockDeck] = useState<TCard[]>(initialGameState.stockDeck);
  const [columns, setColumns] = useState<TCard[][]>(initialGameState.columns);
  const [foundationsColumns, setFoundationsColumns] = useState<TCard[][]>(initialGameState.foundationsColumns);
  const isGameWon = isWin(foundationsColumns);

  const startNewGame = useCallback(() => {
    const newGameState = createNewGameState(deck);

    setStockDeck(newGameState.stockDeck);
    setColumns(newGameState.columns);
    setWasteDeck(newGameState.wasteDeck);
    setFoundationsColumns(newGameState.foundationsColumns);
  }, [deck]);

  const stockCardClick = useCallback(() => {
    // переименовать
    if (stockDeck.length === 0) {
      return;
    }

    const lastCard = stockDeck[stockDeck.length - 1];
    const openedCard = openCard(lastCard);

    setWasteDeck((prev) => [...prev, openedCard]);
    setStockDeck((prev) => prev.slice(0, prev.length - 1));
  }, [stockDeck]);

  const returnWasteCardToStock = useCallback((card: TCard) => {
    setWasteDeck((prev) => prev.slice(0, -1));
    setStockDeck((prev) => [...prev, { ...card, isFaceUp: false }]);
  }, []);

  const handleRestartStockDeck = useCallback(() => {
    const closedCards = [...wasteDeck].reverse().map((card) => ({
      ...card,
      isFaceUp: false,
    }));

    setStockDeck(closedCards);
    setWasteDeck([]);
  }, [wasteDeck]);

  const onDropCardFromWasteToColumn = useCallback((card: TCard, columnIndex: number) => {
    setWasteDeck((prev) => prev.filter((item) => item.id !== card.id));

    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === columnIndex) {
          return [...column, card];
        }

        return column;
      }),
    );
  }, []);

  const handleCanMoveCardToColumn = useCallback(
    (card: TCard, columnIndex: number) => {
      return canMoveCardToColumn(card, columnIndex, columns);
    },
    [columns],
  );

  const onDropCardFromColumnToOtherColumn = useCallback((movingCards: TCard[], cardIndex: number, cardColumnIndex: number, columnIndex: number) => {
    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === cardColumnIndex) {
          const newColumn = column.slice(0, cardIndex);
          if (newColumn.length === 0) return newColumn;

          const lastIndex = newColumn.length - 1;

          const updatedLastCard = openCard(newColumn[lastIndex]);

          return [...newColumn.slice(0, lastIndex), updatedLastCard];
        } else if (index === columnIndex) {
          return [...column, ...movingCards];
        }
        return column;
      }),
    );
  }, []);

  const handleCanMoveCardToFoundationColumn = useCallback(
    (card: TCard, columnIndex: number) => {
      return canMoveCardToFoundationColumn(card, columnIndex, foundationsColumns);
    },
    [foundationsColumns],
  );

  const onDropCardFromWasteToFoundationColumn = useCallback((card: TCard, columnIndex: number) => {
    setWasteDeck((prev) => prev.filter((item) => item.id !== card.id));

    setFoundationsColumns((prev) =>
      prev.map((column, index) => {
        if (index === columnIndex) {
          return [...column, card];
        } else {
          return column;
        }
      }),
    );
  }, []);

  const onDropCardFromColumnToFoundationColumn = useCallback((card: TCard, cardColumnIndex: number, columnIndex: number) => {
    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === cardColumnIndex) {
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

    setFoundationsColumns((prev) => {
      const newFoundationsColumns = prev.map((column, index) => {
        if (index === columnIndex) {
          return [...column, card];
        }

        return column;
      });

      return newFoundationsColumns;
    });
  }, []);

  const onDropCardFromFoundationColumnToColumn = useCallback((card: TCard, cardColumnIndex: number, columnIndex: number) => {
    setFoundationsColumns((prev) =>
      prev.map((column, index) => {
        if (index === cardColumnIndex) {
          return column.filter((item) => item.id !== card.id);
        } else {
          return column;
        }
      }),
    );

    setColumns((prev) =>
      prev.map((column, index) => {
        if (index === columnIndex) {
          return [...column, card];
        }

        return column;
      }),
    );
  }, []);

  const onDropCardFromFoundationColumnToFoundationColumn = useCallback((card: TCard, cardColumnIndex: number, columnIndex: number) => {
    setFoundationsColumns((prev) =>
      prev.map((column, index) => {
        if (index === cardColumnIndex) {
          return column.filter((item) => item.id !== card.id);
        }

        if (index === columnIndex) {
          return [...column, card];
        }

        return column;
      }),
    );
  }, []);

  return (
    <GameProvider
      value={{
        stockCardClick,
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
                  <div className="game__stock_restart-btn" onClick={handleRestartStockDeck}>
                    ↻
                  </div>
                )}
              </div>

              <div className="game__waste">
                {wasteDeck.map((card, index) => (
                  <WasteCard
                    key={card.id}
                    card={card}
                    returnWasteCardToStock={index === wasteDeck.length - 1 ? returnWasteCardToStock : undefined}
                  />
                ))}
              </div>
            </div>

            <div className="game__foundations">
              {foundationsColumns.map((column, index) => (
                <FoundationsColumns key={index} columnIndex={index} cards={column} />
              ))}
            </div>
          </div>

          <div className="game__bottom">
            <div className="game__tableau">
              {columns.map((column, index) => (
                <Column key={index} columnIndex={index} cards={column} />
              ))}
            </div>
          </div>
        </div>
        <CustomDragLayer />
      </div>
    </GameProvider>
  );
};
