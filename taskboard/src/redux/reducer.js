import { ADD_TASK, TOGGLE_TASK, DELETE_TASK } from './actions';

// El estado inicial de nuestra aplicación
const initialState = {
    tasks: []
};

// El reducer principal que maneja las acciones de tareas
function taskReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_TASK:
            // Retorna un nuevo estado, copiando el anterior y añadiendo la nueva tarea
            return {
                ...state,
                tasks: [...state.tasks, action.payload]
            };
        case TOGGLE_TASK:
            // Retorna un nuevo estado, mapeando las tareas
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    // Si el ID coincide, retorna una *copia* de la tarea con 'completada' invertido
                    task.id === action.payload
                        ? { ...task, completada: !task.completada }
                        : task // Sino, retorna la tarea sin cambios
                )
            };
        case DELETE_TASK:
            // Retorna un nuevo estado, filtrando la tarea con el ID correspondiente
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload)
            };
        default:
            // Si la acción no se reconoce, retorna el estado sin cambios
            return state;
    }
}

export default taskReducer;