
function TaskItem({ title, completed, onToggle, onDelete }) {
  return (
    <li onClick={onToggle}>
      <span className={completed ? "completed" : ""}>
  {title} {completed ? "✅" : "⬜"}
    </span>

      <button
        onClick={(event) => {
          event.stopPropagation();
          onDelete();
        }}
      >
        Elimina
      </button>
    </li>
  );
}

export default TaskItem;
