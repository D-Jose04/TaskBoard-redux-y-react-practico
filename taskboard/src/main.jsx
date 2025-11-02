import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // 1. Importamos el Provider
import store from './redux/store';      // 2. Importamos nuestro store
import App from './App';
import './index.css';                 // (Vite ya incluye este archivo)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 3. Envolvemos la App con el Provider y le pasamos el store */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);