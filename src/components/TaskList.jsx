
import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  return (
    <section>
      <h2>Le tue attività</h2>
        {tasks.length === 0 && <p>Nessuna attività, aggiungine una!</p>}
      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            title={task.title}
            completed={task.completed}
            onToggle={() => onToggleTask(task.id)}
            onDelete={() => onDeleteTask(task.id)}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;
