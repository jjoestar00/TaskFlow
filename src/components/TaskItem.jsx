function TaskItem({ title, completed, onToggle, onDelete }) {
  return (
    <li onClick={onToggle}>
      {title} {completed ? "✅" : "⬜"}
      <button onClick={onDelete}>Elimina</button>
    </li>
  );
}

export default TaskItem;