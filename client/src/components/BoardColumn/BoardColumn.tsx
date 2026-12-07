import { BoardCard } from "../BoardCard/BoardCard";
import type { Card } from "../../types/card";

type BoardColumnProps = {
  cards: Card[];
  onDelete: (id: string) => void;
};

export function BoardColumn({ cards, onDelete }: BoardColumnProps) {
  return (
    <section>
      <h2>Колонка</h2>
      <ul>
        {cards.map((card) => (
          <li key={card.id}>
            <BoardCard title={card.title} isDone={card.isDone} id={card.id} onDelete={onDelete} />
          </li>
        ))}
      </ul>
    </section>
  );
}