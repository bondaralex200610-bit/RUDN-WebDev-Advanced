import { BoardCard } from "../BoardCard/BoardCard";
import type { Card } from "../../types/card";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCard, markCardDone } from "../../api/cards";
import styles from "./BoardColumn.module.css";

type BoardColumnProps = {
  cards: Card[];
};

export function BoardColumn({ cards }: BoardColumnProps) {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });
  const markMutation = useMutation({
    mutationFn: ({ id, isDone }: { id: string; isDone: boolean }) =>
      markCardDone(id, isDone),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <div className={styles.cards}>
        {cards.map((card) => (
          <BoardCard
            key={card.id}
            title={card.title}
            isDone={card.isDone}
            onDelete={() => deleteMutation.mutate(card.id)}
            onToggleDone={() =>
              markMutation.mutate({ id: card.id, isDone: !card.isDone })
            }
          />
        ))}
      </div>
    </section>
  );
}
