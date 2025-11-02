import React from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

// Opcional: importamos un CSS básico que crearemos
import './App.css'; 

function App() {
  return (
    <div className="task-board-app">
      <h1>Bienvenido a TaskBoard </h1>
      <p>Tu aplicación para llevar a cabo tus actividades. :)</p>
      
      {/* 1. El formulario para agregar tareas */}
      <TaskForm />

      {/* 2. La lista que muestra las tareas */}
      <TaskList />
    </div>
  );
}

export default App;