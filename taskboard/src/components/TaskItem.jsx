import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask } from '../redux/actions';

// Recibe una tarea individual como prop
export default function TaskItem({ task }) {
    const dispatch = useDispatch();

    const handleToggle = () => {
        dispatch(toggleTask(task.id));
    };

    const handleDelete = () => {
        dispatch(deleteTask(task.id));
    };

    return (
        // Aplicamos un estilo en línea para tachar la tarea si está completada
        <li style={{ textDecoration: task.completada ? 'line-through' : 'none' }}>
            <span>{task.titulo}</span>
            <div>
                <button onClick={handleToggle}>
                    {task.completada ? 'Desmarcar' : 'Completar'}
                </button>
                <button onClick={handleDelete} style={{ marginLeft: '8px' }}>
                    Eliminar
                </button>
            </div>
        </li>
    );
}