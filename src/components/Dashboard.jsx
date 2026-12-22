import { useState, useEffect } from "react";
import TaskForm from "./Taskform";
import TaskList from "./TaskList";

function Dashboard() {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    return JSON.parse(savedTasks);
  }

  return [
    { id: 1, title: "Studiare React", completed: true },
    { id: 2, title: "Allenarsi", completed: false },
    { id: 3, title: "Aggiornare il portfolio", completed: true },
    { id: 4, title: "Studiare JavaScript", completed: false },
    { id: 5, title: "Caricare progetto su GitHub", completed: false },
  ];
});
  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  function calculateCompleted(tasks) {
    const completed = tasks.filter((task) => {
      return task.completed === true;
    });

    return completed.length;
  }

  // Aggiunge una nuova attività
  function addTask(title) {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  // Cambia lo stato di completamento
  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Elimina un'attività
  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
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

      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </section>
  );
}

export default Dashboard;
