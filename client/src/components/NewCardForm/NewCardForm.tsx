import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard } from "../../api/cards";
import styles from "./NewCardForm.module.css";

export function NewCardForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["cards"] });
      setTitle("");
    },
  });

  const isEmpty = title.trim().length === 0;

  return (
    <div className={styles.form}>
      <input
        className={styles.input}
        placeholder="Название карточки"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button
        className={styles.button}
        type="button"
        disabled={isEmpty || createMutation.isPending}
        onClick={() => createMutation.mutate(title)}
      >
        Добавить
      </button>
    </div>
  );
}
