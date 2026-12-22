
import { useState } from "react";
import TaskForm from "./Taskform";
import TaskList from "./TaskList";

function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Studiare React", completed: true },
    { id: 2, title: "Allenarsi", completed: false },
    { id: 3, title: "Aggiornare il portfolio", completed: true },
    { id: 4, title: "Studiare JavaScript", completed: false },
    { id: 5, title: "Caricare progetto su GitHub", completed: false },
  ]);

  function calculateCompleted(tasks) {
    const completed = tasks.filter((task) => {
      return task.completed === true;
    });

    return completed.length;
  }

  function addTask(title) {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
    };

    function toggleTask(id) {
  setTasks((previousTasks) =>
    previousTasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
}

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  const totalTasks = tasks.length;
  const completedTasks = calculateCompleted(tasks);
  const pendingTasks = totalTasks - completedTasks;

  return (
    <section className="dashboard">
      <h2>Panoramica</h2>
      <p>Ecco il riepilogo delle tue attività!</p>

      <div className="stats">
        <div>
          <h3>Totali</h3>
          <span>{totalTasks}</span>
        </div>

        <div>
          <h3>Completati</h3>
          <span>{completedTasks}</span>
        </div>

        <div>
          <h3>Da fare</h3>
          <span>{pendingTasks}</span>
        </div>
      </div>

      <TaskForm onAddTask={addTask} />

      <TaskList tasks={tasks} onToggleTask={toggleTask} /> 
    </section>
  );
}

export default Dashboard;
