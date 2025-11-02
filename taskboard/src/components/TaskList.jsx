import React from 'react';
import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';

export default function TaskList() {
    // useSelector es el "hook" para leer datos del store de Redux
    // Seleccionamos el array 'tasks' del estado global
    const tasks = useSelector(state => state.tasks);

    return (
        <ul className="task-list">
            {tasks.length === 0 ? (
                <p>No hay tareas pendientes.</p>
            ) : (
                // Mapeamos el array de tareas y creamos un TaskItem por cada una
                tasks.map(task => (
                    <TaskItem key={task.id} task={task} />
                ))
            )}
        </ul>
    );
}