export type Card = {
  id: string;
  title: string;
  details: string;
};

export type Column = {
  id: string;
  title: string;
  cardIds: string[];
};

export type BoardState = {
  columns: Column[];
  cards: Record<string, Card>;
};

export type BoardAction =
  | { type: "renameColumn"; columnId: string; title: string }
  | {
      type: "addCard";
      columnId: string;
      title: string;
      details: string;
      cardId?: string;
    }
  | { type: "deleteCard"; cardId: string }
  | {
      type: "moveCard";
      cardId: string;
      toColumnId: string;
      toIndex: number;
    };
