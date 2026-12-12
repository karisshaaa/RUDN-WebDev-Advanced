import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
  onDelete?: (id: string) => void;
};

export function BoardCard({ id, title, isDone, onDelete }: BoardCardProps) {
  return (
    <article className={`${styles.card} ${isDone ? styles.done : ""}`}>
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete?.(id)}
      >
        ×
      </button>
      <h3 className={styles.title}>{title}</h3>
    </article>
  );
}