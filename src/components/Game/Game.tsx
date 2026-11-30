import { useState, useCallback, useEffect } from "react";
import { Column } from "../Column/Column";
import { StockCard } from "../StockCard/StockCard";
import { WasteCard } from "../WasteCard/WasteCard";
import { FoundationsColumns } from "../FoundationsColumns/FoundationsColumns";
import { CustomDragLayer } from "../CustomDragLayer/CustomDragLayer";
import { createDeck, shuffleDeck, fillColumnsWithCards, openCard, isWin, canMoveCardToColumn, canMoveCardToFoundationColumn } from "../../helper";
import type { TCard } from "../../helper";
import { GameProvider } from "../../GameContext";
import "./Game.css";

export interface ICard {
  name: string;
}

export const Game = () => {
  const [wasteDeck, setWasteDeck] = useState<TCard[]>([]);
  const [stockDeck, setStockDeck] = useState<TCard[]>(() => {
    const deck = createDeck();
    const shuffledDeck = shuffleDeck(deck);
    console.log("stockDeck1", deck, shuffledDeck);
    return shuffledDeck.slice(28, 52);
  });

  const [columns, setColumns] = useState<TCard[][]>(() => {
    const deck = createDeck();
    const shuffledDeck = shuffleDeck(deck);
    console.log("columns2", deck, shuffledDeck);
    const emptyColumns = Array.from({ length: 7 }, () => []);
    return fillColumnsWithCards(shuffledDeck, emptyColumns);
  });

  const [foundationsColumns, setFoundationsColumns] = useState<TCard[][]>([[], [], [], []]);
  const [isGameWon, setIsGameWon] = useState(false);

  const stockCardClick = useCallback(() => {
    if (stockDeck.length === 0) {
      return;
    }

    const lastCard = stockDeck[stockDeck.length - 1];
    const openedCard = openCard(lastCard);

    setWasteDeck((prev) => [...prev, openedCard]);
    setStockDeck((prev) => prev.slice(0, prev.length - 1));
  }, [stockDeck]);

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

  // useEffect(() => {
  //   console.log("Waste Deck:", wasteDeck);
  // }, [wasteDeck]);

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

      if (isWin(newFoundationsColumns)) {
        setIsGameWon(true);
      }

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

  return (
    <GameProvider
      value={{
        wasteDeck,
        setWasteDeck,
        stockDeck,
        setStockDeck,
        columns,
        setColumns,
        foundationsColumns,
        setFoundationsColumns,
        isGameWon,
        setIsGameWon,
        stockCardClick,
        handleRestartStockDeck,
        onDropCardFromWasteToColumn,
        canMoveCardToColumn: handleCanMoveCardToColumn,
        onDropCardFromColumnToOtherColumn,
        handleCanMoveCardToFoundationColumn,
        onDropCardFromWasteToFoundationColumn,
        onDropCardFromColumnToFoundationColumn,
        onDropCardFromFoundationColumnToColumn,
        canMoveCardToFoundationColumn: handleCanMoveCardToFoundationColumn,
      }}
    >
      <div className="game-wrapper">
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
                {wasteDeck.map((card) => (
                  <WasteCard key={card.id} card={card} />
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
