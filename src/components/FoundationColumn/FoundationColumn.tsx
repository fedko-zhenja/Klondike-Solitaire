import { useDrop } from "react-dnd";
import type { DragItem } from "../../game/types";
import type { TCard } from "../../game/types";
import { useGameContext } from "../../context/GameContext";
import { FoundationCard } from "../FoundationCard/FoundationCard";

interface FoundationColumnProps {
  targetColumnIndex: number;
  cards: TCard[];
}

export const FoundationColumn = ({ targetColumnIndex, cards }: FoundationColumnProps) => {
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

        return canMoveCardToFoundationColumn(item.card, targetColumnIndex);
      },
      drop: (item: DragItem) => {
        if (item.type === "waste-card") {
          onDropCardFromWasteToFoundationColumn(item.card, targetColumnIndex);
        }

        if (item.type === "column-card") {
          onDropCardFromColumnToFoundationColumn(item.card, item.sourceColumnIndex, targetColumnIndex);
        }

        if (item.type === "foundation-card") {
          onDropCardFromFoundationColumnToFoundationColumn(item.card, item.sourceColumnIndex, targetColumnIndex);
        }
      },
    }),
    [
      targetColumnIndex,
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
        <FoundationCard key={card.id} card={card} sourceColumnIndex={targetColumnIndex} />
      ))}
    </div>
  );
};
