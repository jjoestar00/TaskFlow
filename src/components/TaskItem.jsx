function TaskItem({ title, completed, onToggle }) {
  return (
    
     <li onClick={onToggle}>
  {title} {completed ? "✅" : "⬜"}
</li>
    
  );
}

export default TaskItem;