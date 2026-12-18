import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
  onDelete?: (id: string) => void;
  onToggleDone?: (id: string, isDone: boolean) => void;
};

export function BoardCard({
  id,
  title,
  isDone,
  onDelete,
  onToggleDone,
}: BoardCardProps) {
  return (
    <article className={`${styles.card} ${isDone ? styles.done : ""}`}>
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete?.(id)}
      >
        ×
      </button>
      <label className={styles.doneToggle}>
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggleDone?.(id, !isDone)}
        />
      </label>
      <h3 className={styles.title}>{title}</h3>
    </article>
  );
}