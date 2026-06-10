import { createInitialState } from "./dummy-data";
import type { BoardAction, BoardState } from "./types";

export { createInitialState };

export function boardReducer(
  state: BoardState,
  action: BoardAction,
): BoardState {
  switch (action.type) {
    case "renameColumn":
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: action.title } : col,
        ),
      };

    case "addCard": {
      const cardId = action.cardId ?? crypto.randomUUID();
      const card = {
        id: cardId,
        title: action.title,
        details: action.details,
      };
      return {
        ...state,
        cards: { ...state.cards, [cardId]: card },
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: [...col.cardIds, cardId] }
            : col,
        ),
      };
    }

    case "deleteCard": {
      const { [action.cardId]: _removed, ...remainingCards } = state.cards;
      return {
        ...state,
        cards: remainingCards,
        columns: state.columns.map((col) => ({
          ...col,
          cardIds: col.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }

    case "moveCard": {
      const fromColumn = state.columns.find((col) =>
        col.cardIds.includes(action.cardId),
      );
      if (!fromColumn) return state;

      const fromIndex = fromColumn.cardIds.indexOf(action.cardId);
      const fromColumnId = fromColumn.id;

      if (fromColumnId === action.toColumnId) {
        const newCardIds = [...fromColumn.cardIds];
        newCardIds.splice(fromIndex, 1);
        const adjustedIndex =
          fromIndex < action.toIndex ? action.toIndex - 1 : action.toIndex;
        newCardIds.splice(adjustedIndex, 0, action.cardId);
        return {
          ...state,
          columns: state.columns.map((col) =>
            col.id === fromColumnId ? { ...col, cardIds: newCardIds } : col,
          ),
        };
      }

      return {
        ...state,
        columns: state.columns.map((col) => {
          if (col.id === fromColumnId) {
            return {
              ...col,
              cardIds: col.cardIds.filter((id) => id !== action.cardId),
            };
          }
          if (col.id === action.toColumnId) {
            const newCardIds = [...col.cardIds];
            newCardIds.splice(action.toIndex, 0, action.cardId);
            return { ...col, cardIds: newCardIds };
          }
          return col;
        }),
      };
    }

    default:
      return state;
  }
}
