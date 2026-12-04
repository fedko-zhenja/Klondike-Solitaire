export const cardSuits = ["hearts", "diamonds", "clubs", "spades"] as const;
export type TSuit = (typeof cardSuits)[number];

export const cardRanks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"] as const;
export type TRank = (typeof cardRanks)[number];

export const cardSuitSymbols: Record<TSuit, string> = {
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣",
  spades: "♠",
};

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

const COLUMN_COUNT = 7;
const CARD_COUNT_FOR_COLUMNS = 28; // заменить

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

  let currentIndex = 0;

  const arrayColumnsWithCards = columns.map((_, index: number) => {
    const count = index + 1; // сколько карт в колонке

    const columnCards = cardsForColumns
      .slice(currentIndex, currentIndex + count)
      .map((card, cardIndex) => ({
        ...card,
        isFaceUp: cardIndex === count - 1,
      }));

    currentIndex += count; // сдвигаем указатель

    return columnCards;
  });

  return arrayColumnsWithCards;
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

export const canMoveCardToColumn = (card: TCard, columnIndex: number, columns: TCard[][]): boolean => {
  const lastCardInColumn = columns[columnIndex][columns[columnIndex].length - 1];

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

export const isWin = (foundationsColumns: TCard[][]): boolean => {
  return foundationsColumns.every((column) => column.length === 13);
};

export const canMoveCardToFoundationColumn = (card: TCard, columnIndex: number, foundationsColumns: TCard[][]): boolean => {
  const lastCardInColumn = foundationsColumns[columnIndex][foundationsColumns[columnIndex].length - 1];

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
