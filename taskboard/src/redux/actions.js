// Definimos los tipos de acciones como constantes para evitar errores tipográficos
export const ADD_TASK = 'ADD_TASK';
export const TOGGLE_TASK = 'TOGGLE_TASK';
export const DELETE_TASK = 'DELETE_TASK';

// Action Creators (funciones que crean el objeto 'action')
export const addTask = (titulo) => ({
    type: ADD_TASK,
    payload: {
        id: Date.now(), // Usamos un timestamp simple como ID
        titulo,
        completada: false
    }
});

export const toggleTask = (id) => ({
    type: TOGGLE_TASK,
    payload: id // El ID de la tarea a modificar
});

export const deleteTask = (id) => ({
    type: DELETE_TASK,
    payload: id // El ID de la tarea a eliminar
});