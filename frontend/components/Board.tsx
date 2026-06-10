"use client";

import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useReducer, useState } from "react";
import { boardReducer, createInitialState } from "@/lib/board-state";
import type { BoardState } from "@/lib/types";
import { CardOverlay } from "./Card";
import { Column } from "./Column";

function resolveDropTarget(
  state: BoardState,
  overId: string,
): { toColumnId: string; toIndex: number } | null {
  const targetColumn = state.columns.find((col) => col.id === overId);
  if (targetColumn) {
    return { toColumnId: overId, toIndex: targetColumn.cardIds.length };
  }

  const columnWithCard = state.columns.find((col) =>
    col.cardIds.includes(overId),
  );
  if (!columnWithCard) return null;

  return {
    toColumnId: columnWithCard.id,
    toIndex: columnWithCard.cardIds.indexOf(overId),
  };
}

export function Board() {
  const [state, dispatch] = useReducer(boardReducer, undefined, createInitialState);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveCardId(event.active.id as string);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveCardId(null);
    const { active, over } = event;
    if (!over) return;

    const cardId = active.id as string;
    const target = resolveDropTarget(state, over.id as string);
    if (!target) return;

    const fromColumn = state.columns.find((col) =>
      col.cardIds.includes(cardId),
    );
    if (!fromColumn) return;

    const fromIndex = fromColumn.cardIds.indexOf(cardId);
    if (
      fromColumn.id === target.toColumnId &&
      (fromIndex === target.toIndex || fromIndex === target.toIndex - 1)
    ) {
      return;
    }

    dispatch({
      type: "moveCard",
      cardId,
      toColumnId: target.toColumnId,
      toIndex: target.toIndex,
    });
  }

  const activeCard = activeCardId ? state.cards[activeCardId] : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {state.columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            cards={state.cards}
            dispatch={dispatch}
          />
        ))}
      </div>
      <DragOverlay>
        {activeCard ? <CardOverlay card={activeCard} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
