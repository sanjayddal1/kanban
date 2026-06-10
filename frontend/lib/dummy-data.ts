import type { BoardState } from "./types";

export function createInitialState(): BoardState {
  const cards = {
    c1: {
      id: "c1",
      title: "Research competitors",
      details: "Review top 5 kanban tools and note standout UX patterns.",
    },
    c2: {
      id: "c2",
      title: "Define MVP scope",
      details: "Lock features: single board, five columns, drag and drop.",
    },
    c3: {
      id: "c3",
      title: "Wireframe board layout",
      details: "Sketch column headers, card shape, and add-card flow.",
    },
    c4: {
      id: "c4",
      title: "Set up Next.js project",
      details: "Scaffold frontend with Tailwind and testing tooling.",
    },
    c5: {
      id: "c5",
      title: "Build card components",
      details: "Title, details, delete control, and hover states.",
    },
    c6: {
      id: "c6",
      title: "Implement drag and drop",
      details: "Integrate dnd-kit for reorder and cross-column moves.",
    },
    c7: {
      id: "c7",
      title: "Write unit tests",
      details: "Cover reducer mutations and key component interactions.",
    },
    c8: {
      id: "c8",
      title: "Add Playwright tests",
      details: "E2E coverage for add, delete, rename, and drag flows.",
    },
    c9: {
      id: "c9",
      title: "Polish visual design",
      details: "Apply brand colors, spacing, and subtle shadows.",
    },
    c10: {
      id: "c10",
      title: "Ship MVP",
      details: "Final build check and handoff with dev server running.",
    },
  };

  return {
    columns: [
      {
        id: "col-backlog",
        title: "Backlog",
        cardIds: ["c1", "c2", "c3"],
      },
      {
        id: "col-todo",
        title: "To Do",
        cardIds: ["c4", "c5"],
      },
      {
        id: "col-in-progress",
        title: "In Progress",
        cardIds: ["c6", "c7"],
      },
      {
        id: "col-review",
        title: "Review",
        cardIds: ["c8"],
      },
      {
        id: "col-done",
        title: "Done",
        cardIds: ["c9", "c10"],
      },
    ],
    cards,
  };
}
