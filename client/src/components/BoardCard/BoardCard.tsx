import styles from "./BoardCard.module.css";

type BoardCardProps = {
  title: string;
  isDone: boolean;
  onDelete: () => void;
  onToggleDone: () => void;
};

export function BoardCard({ title, isDone, onDelete, onToggleDone }: BoardCardProps) {
  return (
    <div className={`${styles.card}${isDone ? ` ${styles.done}` : ""}`}>
      <span>{title}</span>
      <div className={styles.actions}>
        <button type="button" onClick={onToggleDone}>
          {isDone ? "Вернуть" : "Выполнено"}
        </button>
        <button type="button" className={styles.delete} onClick={onDelete}>
          Удалить
        </button>
      </div>
    </div>
  );
}
