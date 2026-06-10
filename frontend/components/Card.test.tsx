import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Card } from "./Card";

const card = {
  id: "test-card",
  title: "Test card",
  details: "Test details",
};

function renderCard(onDelete = vi.fn()) {
  return render(
    <DndContext>
      <SortableContext items={[card.id]}>
        <Card card={card} onDelete={onDelete} />
      </SortableContext>
    </DndContext>,
  );
}

describe("Card", () => {
  it("renders title and details", () => {
    renderCard();
    expect(screen.getByText("Test card")).toBeInTheDocument();
    expect(screen.getByText("Test details")).toBeInTheDocument();
  });

  it("calls onDelete when delete is confirmed", async () => {
    const onDelete = vi.fn();
    vi.stubGlobal("confirm", () => true);
    renderCard(onDelete);

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Delete Test card" }));

    expect(onDelete).toHaveBeenCalledWith("test-card");
    vi.unstubAllGlobals();
  });
});
