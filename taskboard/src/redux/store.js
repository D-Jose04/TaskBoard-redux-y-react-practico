import { createStore } from 'redux';
import taskReducer from './reducer';

// Creamos el store usando nuestro reducer
const store = createStore(
    taskReducer,
    // Esta línea habilita la extensión Redux DevTools en el navegador
    // (si la tienes instalada, es muy útil para depurar)
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;