import { useDrop } from "react-dnd";
import { useState } from "react";
import { ColumnCard } from "../ColumnCard/ColumnCard";
import { useGameContext } from "../../context/GameContext";
import type { DragItem } from "../../game/types";
import type { TCard } from "../../game/types";
import "./Column.css";

interface ColumnProps {
  targetColumnIndex: number;
  cards: TCard[];
}

export const Column = ({ targetColumnIndex, cards }: ColumnProps) => {
  const { onDropCardFromWasteToColumn, canMoveCardToColumn, onDropCardFromColumnToOtherColumn, onDropCardFromFoundationColumnToColumn } = useGameContext();
  const [draggingCardIndex, setDraggingCardIndex] = useState<number | null>(null);

  const [{ isOver }, dropRef] = useDrop(
    () => ({
      accept: ["waste-card", "column-card", "foundation-card"],

      canDrop: (item: DragItem) => {
        return canMoveCardToColumn(item.card, targetColumnIndex);
      },

      drop: (item: DragItem) => {
        if (item.type === "waste-card") {
          onDropCardFromWasteToColumn(item.card, targetColumnIndex);
        }

        if (item.type === "column-card") {
          onDropCardFromColumnToOtherColumn(item.movingCards, item.cardIndex, item.sourceColumnIndex, targetColumnIndex);
        }

        if (item.type === "foundation-card") {
          onDropCardFromFoundationColumnToColumn(item.card, item.sourceColumnIndex, targetColumnIndex);
        }
      },

      collect: (monitor) => ({
        isOver: monitor.isOver(),
      }),
    }),
    [targetColumnIndex, cards, canMoveCardToColumn, onDropCardFromWasteToColumn, onDropCardFromColumnToOtherColumn, onDropCardFromFoundationColumnToColumn],
  );

  return (
    <div className={isOver ? "game__column dragging" : "game__column"} ref={dropRef as unknown as React.Ref<HTMLDivElement>}>
      {cards.map((card, index) => {
        const isHidden = draggingCardIndex !== null && index >= draggingCardIndex;

        return <ColumnCard key={card.id} card={card} cards={cards} sourceColumnIndex={targetColumnIndex} index={index} isHidden={isHidden} setDraggingCardIndex={setDraggingCardIndex} />;
      })}
    </div>
  );
};
