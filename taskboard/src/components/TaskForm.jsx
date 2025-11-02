import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions"; // Importamos el action creator

export default function TaskForm() {
    const [titulo, setTitulo] = useState("");
    const dispatch = useDispatch();

    function handleSubmit(e) {
        e.preventDefault();
        if (titulo.trim() === "") return; // Evita agregar tareas vacías

        // Despachamos la acción usando el action creator
        dispatch(addTask(titulo));

        setTitulo(""); // Limpiamos el input
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="titulo"
                placeholder="Nueva tarea"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
            />
            <button type="submit">Agregar</button>
        </form>
    );
}