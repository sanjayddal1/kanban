import { DndContext } from "@dnd-kit/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { createInitialState } from "@/lib/board-state";
import type { BoardAction } from "@/lib/types";
import { Column } from "./Column";

function renderColumn(dispatch = vi.fn()) {
  const state = createInitialState();
  const column = state.columns.find((c) => c.id === "col-todo")!;
  return {
    dispatch,
    ...render(
      <DndContext>
        <Column column={column} cards={state.cards} dispatch={dispatch} />
      </DndContext>,
    ),
  };
}

describe("Column", () => {
  it("renames column on title edit", async () => {
    const dispatch = vi.fn();
    renderColumn(dispatch);

    const user = userEvent.setup();
    await user.click(screen.getByTestId("column-title-col-todo"));
    const input = screen.getByTestId("column-title-input-col-todo");
    await user.clear(input);
    await user.type(input, "Ready{Enter}");

    expect(dispatch).toHaveBeenCalledWith({
      type: "renameColumn",
      columnId: "col-todo",
      title: "Ready",
    } satisfies BoardAction);
  });

  it("dispatches addCard when form is submitted", async () => {
    const dispatch = vi.fn();
    renderColumn(dispatch);

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "+ Add card" }));
    await user.type(screen.getByPlaceholderText("Card title"), "New item");
    await user.type(
      screen.getByPlaceholderText("Details (optional)"),
      "Some notes",
    );
    await user.click(screen.getByRole("button", { name: "Add card" }));

    expect(dispatch).toHaveBeenCalledWith({
      type: "addCard",
      columnId: "col-todo",
      title: "New item",
      details: "Some notes",
    } satisfies BoardAction);
  });
});
