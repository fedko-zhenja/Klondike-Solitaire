import { useDrop } from "react-dnd";
import type { TCard } from "../../game/types";
import { useGameContext } from "../../context/GameContext";
import { FoundationsCard } from "../FoundationCard/FoundationCard";

interface FoundationsColumnsProps {
  columnIndex: number;
  cards: TCard[];
}

type WasteDragItem = {
  type: "waste-card";
  card: TCard;
};

type ColumnDragItem = {
  type: "column-card";
  card: TCard;
  cardIndex: number;
  cardColumnIndex: number;
  isLastCardInColumn: boolean;
  movingCards: TCard[];
};

type FoundationDragItem = {
  type: "foundation-card";
  card: TCard;
  cardColumnIndex: number;
};

type DragItem = WasteDragItem | ColumnDragItem | FoundationDragItem;

export const FoundationsColumns = ({ columnIndex, cards }: FoundationsColumnsProps) => {
  const {
    canMoveCardToFoundationColumn,
    onDropCardFromWasteToFoundationColumn,
    onDropCardFromColumnToFoundationColumn,
    onDropCardFromFoundationColumnToFoundationColumn,
  } = useGameContext();

  const [, dropRef] = useDrop(
    () => ({
      accept: ["waste-card", "column-card", "foundation-card"],
      canDrop: (item: DragItem) => {
        if (item.type === "column-card" && !item.isLastCardInColumn) {
          return false;
        }

        return canMoveCardToFoundationColumn(item.card, columnIndex);
      },
      drop: (item: DragItem) => {
        if (item.type === "waste-card") {
          onDropCardFromWasteToFoundationColumn(item.card, columnIndex);
        }

        if (item.type === "column-card") {
          onDropCardFromColumnToFoundationColumn(item.card, item.cardColumnIndex, columnIndex);
        }

        if (item.type === "foundation-card") {
          onDropCardFromFoundationColumnToFoundationColumn(item.card, item.cardColumnIndex, columnIndex);
        }
      },
    }),
    [
      columnIndex,
      cards,
      canMoveCardToFoundationColumn,
      onDropCardFromWasteToFoundationColumn,
      onDropCardFromColumnToFoundationColumn,
      onDropCardFromFoundationColumnToFoundationColumn,
    ],
  );
  return (
    <div className="game__foundation" ref={dropRef as unknown as React.Ref<HTMLDivElement>}>
      {cards.map((card) => (
        <FoundationsCard key={card.id} card={card} columnIndex={columnIndex} />
      ))}
    </div>
  );
};
