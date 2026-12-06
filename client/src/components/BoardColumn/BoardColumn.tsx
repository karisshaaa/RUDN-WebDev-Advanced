import { BoardCard } from "../BoardCard/BoardCard";
import type { Card } from "../../types/card";

type BoardColumnProps = {
  cards: Card[];
};

export function BoardColumn({ cards }: BoardColumnProps) {
  return (
    <section>
      <h2>Колонка</h2>
      <ul>
        {cards.map((card) => (
          <li key={card.id}>
            <BoardCard title={card.title} isDone={card.isDone} />
          </li>
        ))}
      </ul>
    </section>
  );
}