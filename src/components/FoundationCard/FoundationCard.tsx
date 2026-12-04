import { cardSuitSymbols } from "../../game/data";
import type { TCard } from "../../game/types";
import { useEffect } from "react";
import { useDrag } from "react-dnd";
import { getEmptyImage } from "react-dnd-html5-backend";
import "./FoundationCard.css";

interface FoundationsCardProps {
  card: TCard;
  columnIndex: number;
}

export const FoundationsCard = ({ card, columnIndex }: FoundationsCardProps) => {
  const [{ isDragStart }, dragRef, preview] = useDrag(
    {
      type: "foundation-card",
      item: { type: "foundation-card", card, cardColumnIndex: columnIndex },
      collect: (monitor) => ({
        isDragStart: monitor.isDragging(),
      }),
    },
    [card, columnIndex],
  );

  useEffect(() => {
    preview(getEmptyImage(), { captureDraggingState: true });
  }, [preview]);

  return (
    <div className={isDragStart ? `card-foundation card-foundation_${card.suit} card-foundation-dragged` : `card-foundation card-foundation_${card.suit}`} ref={dragRef as unknown as React.Ref<HTMLDivElement>}>
      <span>{card.rank}</span>
      <span>{cardSuitSymbols[card.suit]}</span>
    </div>
  );
};
