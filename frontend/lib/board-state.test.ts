import { describe, expect, it } from "vitest";
import { boardReducer, createInitialState } from "./board-state";

describe("boardReducer", () => {
  it("renames a column", () => {
    const state = createInitialState();
    const next = boardReducer(state, {
      type: "renameColumn",
      columnId: "col-todo",
      title: "Ready",
    });
    expect(next.columns.find((c) => c.id === "col-todo")?.title).toBe("Ready");
  });

  it("adds a card to a column", () => {
    const state = createInitialState();
    const next = boardReducer(state, {
      type: "addCard",
      columnId: "col-todo",
      title: "New task",
      details: "Some details",
      cardId: "new-card",
    });
    expect(next.cards["new-card"]).toEqual({
      id: "new-card",
      title: "New task",
      details: "Some details",
    });
    expect(next.columns.find((c) => c.id === "col-todo")?.cardIds).toContain(
      "new-card",
    );
  });

  it("deletes a card and removes it from column cardIds", () => {
    const state = createInitialState();
    const next = boardReducer(state, { type: "deleteCard", cardId: "c4" });
    expect(next.cards["c4"]).toBeUndefined();
    expect(
      next.columns.find((c) => c.id === "col-todo")?.cardIds,
    ).not.toContain("c4");
  });

  it("moves a card within the same column", () => {
    const state = createInitialState();
    const column = state.columns.find((c) => c.id === "col-backlog")!;
    const cardId = column.cardIds[0];
    const next = boardReducer(state, {
      type: "moveCard",
      cardId,
      toColumnId: "col-backlog",
      toIndex: column.cardIds.length,
    });
    const updated = next.columns.find((c) => c.id === "col-backlog")!;
    expect(updated.cardIds[updated.cardIds.length - 1]).toBe(cardId);
  });

  it("moves a card across columns", () => {
    const state = createInitialState();
    const next = boardReducer(state, {
      type: "moveCard",
      cardId: "c4",
      toColumnId: "col-done",
      toIndex: 0,
    });
    expect(
      next.columns.find((c) => c.id === "col-todo")?.cardIds,
    ).not.toContain("c4");
    expect(next.columns.find((c) => c.id === "col-done")?.cardIds[0]).toBe(
      "c4",
    );
  });
});
