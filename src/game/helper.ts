import { CARD_COUNT_FOR_COLUMNS, COLUMN_COUNT, cardRanks, cardSuits } from "./data";
import type { TCard, TGameState } from "./types";

export const createDeck = (): TCard[] => {
  const deck: TCard[] = [];

  cardSuits.forEach((suit) => {
    cardRanks.forEach((rank) => {
      deck.push({
        suit,
        rank,
        id: `${rank}-${suit}`,
        isFaceUp: false,
      });
    });
  });

  console.log("Deck created:", deck);
  return deck;
};

export const shuffleDeck = (deck: TCard[]): TCard[] => {
  const shuffled = [...deck];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

export const fillColumnsWithCards = (deck: TCard[], columns: TCard[][]) => {
  const cardsForColumns = deck.slice(0, CARD_COUNT_FOR_COLUMNS);

  let nextCardIndex = 0;

  const columnsWithCards = columns.map((_, index: number) => {
    const cardCountInColumn = index + 1;

    const columnCards = cardsForColumns.slice(nextCardIndex, nextCardIndex + cardCountInColumn).map((card, cardIndex) => ({
      ...card,
      isFaceUp: cardIndex === cardCountInColumn - 1,
    }));

    nextCardIndex += cardCountInColumn;

    return columnCards;
  });

  return columnsWithCards;
};

export const createNewGameState = (deck: TCard[]): TGameState => {
  const shuffledDeck = shuffleDeck(deck);

  return {
    wasteDeck: [],
    stockDeck: shuffledDeck.slice(CARD_COUNT_FOR_COLUMNS).map((card) => ({ ...card })),
    columns: fillColumnsWithCards(
      shuffledDeck,
      Array.from({ length: COLUMN_COUNT }, () => []),
    ),
    foundationsColumns: [[], [], [], []],
  };
};

const getCardSuitColor = (suit: TCard["suit"]) => {
  return suit === "hearts" || suit === "diamonds" ? "red" : "black";
};

const getCardRankValue = (rank: TCard["rank"]): number => {
  if (rank === "A") return 1;
  if (rank === "J") return 11;
  if (rank === "Q") return 12;
  if (rank === "K") return 13;
  return parseInt(rank);
};

export const openCard = (card: TCard): TCard => {
  return { ...card, isFaceUp: true };
};

export const canMoveCardToColumn = (card: TCard, targetColumnIndex: number, columns: TCard[][]): boolean => {
  const lastCardInColumn = columns[targetColumnIndex][columns[targetColumnIndex].length - 1];

  if (!lastCardInColumn) {
    return card.rank === "K";
  }

  if (getCardSuitColor(card.suit) === getCardSuitColor(lastCardInColumn.suit)) {
    return false;
  }

  if (getCardRankValue(card.rank) !== getCardRankValue(lastCardInColumn.rank) - 1) {
    return false;
  }

  return true;
};

export const areAllFoundationColumnsFull = (foundationsColumns: TCard[][]): boolean => {
  return foundationsColumns.every((column) => column.length === 13);
};

export const canMoveCardToFoundationColumn = (card: TCard, targetColumnIndex: number, foundationsColumns: TCard[][]): boolean => {
  const lastCardInColumn = foundationsColumns[targetColumnIndex][foundationsColumns[targetColumnIndex].length - 1];

  if (!lastCardInColumn) {
    return card.rank === "A";
  }

  if (card.suit !== lastCardInColumn.suit) {
    return false;
  }

  if (getCardRankValue(card.rank) !== getCardRankValue(lastCardInColumn.rank) + 1) {
    return false;
  }

  return true;
};
