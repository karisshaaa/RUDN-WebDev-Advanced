import styles from "./BoardHeader.module.css";
import { useBoardFiltersStore } from "../../store/useBoardFiltersStore";

export function BoardHeader() {
  const hideDone = useBoardFiltersStore((state) => state.hideDone);
  const setHideDone = useBoardFiltersStore((state) => state.setHideDone);

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Канбан-доска</h1>
      <div className={styles.controls}>
        <label>
          <input
            type="checkbox"
            checked={hideDone}
            onChange={(e) => setHideDone(e.target.checked)}
          />
          Скрыть выполненные
        </label>
      </div>
    </header>
  );
}