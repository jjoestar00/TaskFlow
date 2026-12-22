function TaskList({ tasks }) {
    return(
        <section>
        <h2>Le tue attività</h2>
        <ul>
  {tasks.map((task) => (
    <li key={task.id}>
      {task.title}
    </li>
  ))}
</ul>
        </section>
        );
    }

export default TaskList;
