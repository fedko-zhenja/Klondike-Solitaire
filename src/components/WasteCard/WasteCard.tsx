import { cardSuitSymbols } from "../../game/data";
import { useEffect } from "react";
import { useDrag } from "react-dnd";
import { getEmptyImage } from "react-dnd-html5-backend";
import type { TCard } from "../../game/types";
import "./WasteCard.css";

interface WasteCardProps {
  card: TCard;
  moveTopCardFromWasteToStock?: (card: TCard) => void;
}

export const WasteCard = ({ card, moveTopCardFromWasteToStock }: WasteCardProps) => {
  const [{ isDragStart }, dragRef, preview] = useDrag({
    type: "waste-card",
    item: { type: "waste-card", card },
    collect: (monitor) => ({
      isDragStart: monitor.isDragging(),
    }),
  });

  useEffect(() => {
    preview(getEmptyImage(), { captureDraggingState: true });
  }, [preview]);

  return (
    <div className={isDragStart ? `card-waste card-waste_${card.suit} card-waste-dragged` : `card-waste card-waste_${card.suit}`} ref={dragRef as unknown as React.Ref<HTMLDivElement>} {...(moveTopCardFromWasteToStock ? { onClick: () => moveTopCardFromWasteToStock(card) } : {})}>
      <span>{card.rank}</span>
      <span>{cardSuitSymbols[card.suit]}</span>
    </div>
  );
};
