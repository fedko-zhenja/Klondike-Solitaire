import type { TCard } from "../../helper";
import { suitSymbols } from "../../helper";
import { useDrag } from "react-dnd";
import "./WasteCard.css";

interface WasteCardProps {
  card: TCard;
  returnWasteCardToStock?: (card: TCard) => void;
}

export const WasteCard = ({ card, returnWasteCardToStock }: WasteCardProps) => {
  const [{ isDragStart }, dragRef] = useDrag({
    type: "waste-card",
    item: { type: "waste-card", card },
    collect: (monitor) => ({
      isDragStart: monitor.isDragging(),
    }),
  });

  return (
    <div className={isDragStart ? `card-waste card-waste_${card.suit} card-waste-dragged` : `card-waste card-waste_${card.suit}`} ref={dragRef as unknown as React.Ref<HTMLDivElement>} {...(returnWasteCardToStock ? { onClick: () => returnWasteCardToStock(card) } : {})}>
      <span>{card.rank}</span>
      <span>{suitSymbols[card.suit]}</span>
    </div>
  );
};
