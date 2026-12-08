import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import type { Card } from "./types/card";
import styles from "./App.module.css";

function App() {
  const cards: Card[] = [
    { id: "1", title: "Изучить компоненты React", isDone: false },
    { id: "2", title: "Разобрать TypeScript props", isDone: true },
    { id: "3", title: "Настроить CSS-модули", isDone: false },
  ];

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          <BoardColumn cards={cards} />
        </div>
      </main>
    </div>
  );
}

export default App;
