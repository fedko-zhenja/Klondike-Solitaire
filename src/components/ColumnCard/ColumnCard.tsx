import { cardSuitSymbols } from "../../game/data";
import { useEffect } from "react";
import { useDrag } from "react-dnd";
import { getEmptyImage } from "react-dnd-html5-backend";
import type { Dispatch, SetStateAction } from "react";
import type { TCard } from "../../game/types";
import "./ColumnCard.css";

interface ColumnCardProps {
  card: TCard;
  cards: TCard[];
  sourceColumnIndex: number;
  index: number;
  isHidden: boolean;
  setDraggingCardIndex: Dispatch<SetStateAction<number | null>>;
}

export const ColumnCard = ({ card, cards, sourceColumnIndex, index, isHidden, setDraggingCardIndex }: ColumnCardProps) => {
  const [, dragRef, preview] = useDrag(
    () => ({
      type: "column-card",

      item: () => {
        setDraggingCardIndex(index);

        return {
          type: "column-card",
          card,
          cardIndex: index,
          sourceColumnIndex,
          isLastCardInColumn: index === cards.length - 1,
          movingCards: cards.slice(index),
        };
      },

      canDrag: () => card.isFaceUp,

      end: () => {
        setDraggingCardIndex(null);
      },
    }),
    [card, index, sourceColumnIndex, cards],
  );

  useEffect(() => {
    preview(getEmptyImage(), { captureDraggingState: true });
  }, [preview]);

  if (!card.isFaceUp) {
    return <div className="card column-card card-back" style={{ top: index * 38 }} />;
  }

  return (
    <div
      className={`card column-card card-${card.suit}`}
      style={{
        top: index * 38,
        opacity: isHidden ? 0 : 1,
      }}
      ref={dragRef as unknown as React.Ref<HTMLDivElement>}
    >
      <span>{card.rank}</span>
      <span>{cardSuitSymbols[card.suit]}</span>
    </div>
  );
};
