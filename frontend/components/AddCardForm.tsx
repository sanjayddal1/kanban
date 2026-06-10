"use client";

import { FormEvent, useState } from "react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
  onCancel: () => void;
};

export function AddCardForm({ onAdd, onCancel }: AddCardFormProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed, details.trim());
    setTitle("");
    setDetails("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2 rounded-lg bg-slate-50 p-3">
      <input
        type="text"
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm text-navy placeholder:text-gray-text focus:border-blue-primary focus:outline-none focus:ring-1 focus:ring-blue-primary"
        autoFocus
      />
      <textarea
        placeholder="Details (optional)"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        rows={2}
        className="w-full resize-none rounded border border-slate-200 px-2 py-1.5 text-sm text-navy placeholder:text-gray-text focus:border-blue-primary focus:outline-none focus:ring-1 focus:ring-blue-primary"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded bg-purple px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-purple/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add card
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded px-3 py-1.5 text-sm text-gray-text transition-colors hover:text-navy"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
