import React, { useState } from 'react';

function TaskApp() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    const handleAddTask = (e) => {
        e.preventDefault();
        if (input.trim() === '') return;
        setTasks([
            ...tasks,
            { id: Date.now(), text: input, completed: false }
        ]);
        setInput('');
    };

    return (
        <div className="task-app">
            <h1>Administrador de Tareas</h1>
            <form onSubmit={handleAddTask} style={{ marginBottom: '1rem' }}>
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Nueva tarea"
                />
                <button type="submit">Agregar</button>
            </form>
            <ul>
                {tasks.length === 0 && <li>No hay tareas aún.</li>}
                {tasks.map(task => (
                    <li key={task.id}>{task.text}</li>
                ))}
            </ul>
        </div>
    );
}

export default TaskApp;
