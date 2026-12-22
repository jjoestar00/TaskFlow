import TaskItem from "./TaskItem";

function TaskList({ tasks }) {
    return(
        <section>
        <h2>Le tue attività</h2>
        <ul>
  {tasks.map((task) => (
  <TaskItem
    key={task.id}
    title={task.title}
    completed={task.completed}
  />
))}
</ul>
        </section>
        );
    }

export default TaskList;
