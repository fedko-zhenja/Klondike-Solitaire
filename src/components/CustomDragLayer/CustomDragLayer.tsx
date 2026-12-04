import { useDragLayer } from "react-dnd";
import { cardSuitSymbols } from "../../game/data";
import type { TCard } from "../../game/types";
import "./CustomDragLayer.css";

type ColumnDragItem = {
  type: "column-card";
  card: TCard;
  movingCards: TCard[];
};

type WasteDragItem = {
  type: "waste-card";
  card: TCard;
};

type FoundationDragItem = {
  type: "foundation-card";
  card: TCard;
};

type DragItem = ColumnDragItem | WasteDragItem | FoundationDragItem;

const getCardClassName = (item: DragItem, card: TCard): string => {
  if (item.type === "column-card") {
    return `card column-card card-${card.suit}`;
  }

  if (item.type === "waste-card") {
    return `card-waste card-waste_${card.suit}`;
  }

  return `card-foundation card-foundation_${card.suit}`;
};

export const CustomDragLayer = () => {
  const { item, isDragging, currentOffset } = useDragLayer((monitor) => ({
    item: monitor.getItem() as DragItem | null,
    isDragging: monitor.isDragging(),
    currentOffset: monitor.getSourceClientOffset(),
  }));

  if (!isDragging || !currentOffset || !item) {
    return null;
  }

  const cards = item.type === "column-card" ? item.movingCards : [item.card];

  return (
    <div className="custom-drag-layer">
      <div
        className="custom-drag-layer__cards"
        style={{
          transform: `translate(${currentOffset.x}px, ${currentOffset.y}px)`,
        }}
      >
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={getCardClassName(item, card)}
            style={{
              top: item.type === "column-card" ? `${index * 38}px` : 0,
            }}
          >
            <span>{card.rank}</span>
            <span>{cardSuitSymbols[card.suit]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
