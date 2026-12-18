import { BoardCard } from "../BoardCard/BoardCard";
import type { Card } from "../../types/card";

type BoardColumnProps = {
  cards: Card[];
  onDelete: (id: string) => void;
  onToggleDone: (id: string, isDone: boolean) => void;
};

export function BoardColumn({ cards, onDelete, onToggleDone }: BoardColumnProps) {
  return (
    <section>
      <h2>Колонка</h2>
      <ul>
        {cards.map((card) => (
          <li key={card.id}>
            <BoardCard
              title={card.title}
              isDone={card.isDone}
              id={card.id}
              onDelete={onDelete}
              onToggleDone={onToggleDone}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}