
import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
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

  const [filter, setFilter] = useState("all");

  // Salvataggio automatico
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Calcolo attività completate
  function calculateCompleted(tasks) {
    return tasks.filter((task) => task.completed === true).length;
  }

  // Aggiunta attività
  function addTask(title) {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  // Completamento attività
  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Eliminazione attività
  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  // Filtro attività
  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") {
      return task.completed === false;
    }

    if (filter === "completed") {
      return task.completed === true;
    }

    return true;
  });

  // Statistiche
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

      <h2>Le tue attività</h2>

      {/* Pulsanti filtro */}
    <div className="filters">
  <button
    className={filter === "all" ? "active" : ""}
    onClick={() => setFilter("all")}
  >
    Tutte
  </button>

  <button
    className={filter === "pending" ? "active" : ""}
    onClick={() => setFilter("pending")}
  >
    Da fare
  </button>

  <button
    className={filter === "completed" ? "active" : ""}
    onClick={() => setFilter("completed")}
  >
    Completate
  </button>
</div>

      {filteredTasks.length === 0 && (
        <p>Nessuna attività da mostrare.</p>
      )}

      <TaskList
        tasks={filteredTasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </section>
  );
}

export default Dashboard;
