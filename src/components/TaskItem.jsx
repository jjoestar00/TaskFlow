function TaskItem({ title, completed }) {
  return (
    
      <li>{title} {completed ? "✅" : "⬜"} </li>
    
  );
}

export default TaskItem;