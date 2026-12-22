
import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) return;

    onAddTask(title);
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nuova attività..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">Aggiungi</button>
    </form>
  );
}

export default TaskForm;
