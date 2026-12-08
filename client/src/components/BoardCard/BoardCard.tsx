import styles from "./BoardCard.module.css";

type BoardCardProps = {
  title: string;
  isDone: boolean;
  onDelete: () => void;
};

export function BoardCard({ title, isDone, onDelete }: BoardCardProps) {
  return (
    <div className={`${styles.card}${isDone ? ` ${styles.done}` : ""}`}>
      <span>{title}</span>
      <button type="button" className={styles.delete} onClick={onDelete}>
        Удалить
      </button>
    </div>
  );
}
