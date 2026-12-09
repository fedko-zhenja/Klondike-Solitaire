import { cardSuitSymbols } from "../../game/data";
import { useEffect } from "react";
import { useDrag } from "react-dnd";
import { getEmptyImage } from "react-dnd-html5-backend";
import type { TCard } from "../../game/types";
import "./FoundationCard.css";

interface FoundationCardProps {
  card: TCard;
  sourceColumnIndex: number;
}

export const FoundationCard = ({ card, sourceColumnIndex }: FoundationCardProps) => {
  const [{ isDragStart }, dragRef, preview] = useDrag(
    {
      type: "foundation-card",
      item: { type: "foundation-card", card, sourceColumnIndex },
      collect: (monitor) => ({
        isDragStart: monitor.isDragging(),
      }),
    },
    [card, sourceColumnIndex],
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
