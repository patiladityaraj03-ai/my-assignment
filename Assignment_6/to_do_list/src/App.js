import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 1. Initialize state with data from LocalStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('sentinel_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [inputValue, setInputValue] = useState('');

  // 2. Sync with LocalStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('sentinel_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (!inputValue.trim()) return;

    const newTask = {
      id: crypto.randomUUID(), // More modern than Date.now()
      text: inputValue.trim(),
      isCompleted: false,      // New property for completion logic
      createdAt: new Date().toISOString()
    };

    setTasks([newTask, ...tasks]); // Adds new tasks to the TOP
    setInputValue('');
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    ));
  };

  const handleDelete = (idToDelete) => {
    // Add a subtle confirmation for UX
    setTasks(tasks.filter((task) => task.id !== idToDelete));
  };

  return (
    <div className="container">
      <header className="header">
        <h2>Aetheria Tasks</h2>
        <p className="task-count">
          {tasks.filter(t => !t.isCompleted).length} Pending Operations
        </p>
      </header>

      <div className="inputGroup">
        <input
          type="text"
          className="input"
          placeholder="Deploy new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button 
          className="addButton" 
          onClick={handleAdd}
          disabled={!inputValue.trim()}
        >
          Deploy
        </button>
      </div>

      <div className="list">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div key={task.id} className={`listItem ${task.isCompleted ? 'completed' : ''}`}>
              <div className="task-content" onClick={() => toggleComplete(task.id)}>
                <div className="checkbox">
                  {task.isCompleted && "✓"}
                </div>
                <span className="taskText">{task.text}</span>
              </div>
              
              <button
                className="deleteButton"
                onClick={() => handleDelete(task.id)}
              >
                Clear
              </button>
            </div>
          ))
        ) : (
          <div className="emptyState">
            <p>System Idle. No active tasks detected.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;