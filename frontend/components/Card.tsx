"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card as CardType } from "@/lib/types";

type CardProps = {
  card: CardType;
  onDelete: (cardId: string) => void;
};

export function Card({ card, onDelete }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  function handleDelete() {
    if (window.confirm(`Delete "${card.title}"?`)) {
      onDelete(card.id);
    }
  }

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`card-${card.id}`}
      className={`group rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md ${
        isDragging ? "opacity-40" : ""
      }`}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 flex-shrink-0 cursor-grab touch-none text-gray-text active:cursor-grabbing"
          aria-label={`Drag ${card.title}`}
          {...attributes}
          {...listeners}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden
          >
            <circle cx="5" cy="4" r="1.5" />
            <circle cx="11" cy="4" r="1.5" />
            <circle cx="5" cy="8" r="1.5" />
            <circle cx="11" cy="8" r="1.5" />
            <circle cx="5" cy="12" r="1.5" />
            <circle cx="11" cy="12" r="1.5" />
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-navy">{card.title}</h3>
          <p className="mt-1 text-sm text-gray-text">{card.details}</p>
        </div>
        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Delete ${card.title}`}
          className="flex-shrink-0 rounded p-1 text-gray-text opacity-0 transition-opacity hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
    </article>
  );
}

export function CardOverlay({ card }: { card: CardType }) {
  return (
    <article className="rounded-lg border-2 border-accent-yellow bg-white p-3 shadow-lg ring-2 ring-accent-yellow/30">
      <h3 className="text-sm font-semibold text-navy">{card.title}</h3>
      <p className="mt-1 text-sm text-gray-text">{card.details}</p>
    </article>
  );
}
