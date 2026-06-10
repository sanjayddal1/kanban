"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { KeyboardEvent, useState } from "react";
import type { BoardAction, BoardState } from "@/lib/types";
import { AddCardForm } from "./AddCardForm";
import { Card } from "./Card";

type ColumnProps = {
  column: BoardState["columns"][number];
  cards: BoardState["cards"];
  dispatch: React.Dispatch<BoardAction>;
};

export function Column({ column, cards, dispatch }: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [showAddForm, setShowAddForm] = useState(false);

  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  function saveTitle() {
    const trimmed = editTitle.trim();
    if (trimmed && trimmed !== column.title) {
      dispatch({
        type: "renameColumn",
        columnId: column.id,
        title: trimmed,
      });
    } else {
      setEditTitle(column.title);
    }
    setIsEditing(false);
  }

  function handleTitleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") saveTitle();
    if (e.key === "Escape") {
      setEditTitle(column.title);
      setIsEditing(false);
    }
  }

  function handleAddCard(title: string, details: string) {
    dispatch({ type: "addCard", columnId: column.id, title, details });
    setShowAddForm(false);
  }

  return (
    <section
      data-testid={`column-${column.id}`}
      className="flex w-72 flex-shrink-0 flex-col rounded-xl bg-slate-100/80 shadow-sm"
    >
      <header className="border-t-4 border-accent-yellow px-3 pb-2 pt-3">
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={handleTitleKeyDown}
            className="w-full rounded border border-blue-primary bg-white px-2 py-1 text-sm font-semibold text-navy focus:outline-none"
            autoFocus
            data-testid={`column-title-input-${column.id}`}
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="w-full text-left text-sm font-semibold text-navy hover:text-blue-primary"
            data-testid={`column-title-${column.id}`}
          >
            {column.title}
            <span className="ml-2 text-xs font-normal text-gray-text">
              {column.cardIds.length}
            </span>
          </button>
        )}
      </header>

      <div
        ref={setNodeRef}
        className={`flex min-h-[120px] flex-1 flex-col gap-2 px-3 pb-3 transition-colors ${
          isOver ? "rounded-lg bg-blue-primary/5" : ""
        }`}
      >
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          {column.cardIds.map((cardId) => {
            const card = cards[cardId];
            if (!card) return null;
            return (
              <Card
                key={cardId}
                card={card}
                onDelete={(id) =>
                  dispatch({ type: "deleteCard", cardId: id })
                }
              />
            );
          })}
        </SortableContext>

        {showAddForm ? (
          <AddCardForm
            onAdd={handleAddCard}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm text-blue-primary transition-colors hover:border-blue-primary hover:bg-white"
          >
            + Add card
          </button>
        )}
      </div>
    </section>
  );
}
