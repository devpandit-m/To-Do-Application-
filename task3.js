import React, { useState } from 'react';
import './task3.css';

function Task3() {
  // Always initialize with an empty array []
  const [tasks, setTasks] = useState([]); 
  const [input, setInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentTask, setCurrentTask] = useState({});

  // ADD TASK
  const addTask = () => {
    if (input.trim() !== '') {
      const newTask = { id: Date.now(), text: input };
      // Use the functional update to ensure we have the latest state
      setTasks(prevTasks => [...prevTasks, newTask]);
      setInput('');
    }
  };

  // DELETE TASK
  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter((task) => task.id !== id));
  };

  // ENTER EDIT MODE
  const editTask = (task) => {
    setIsEditing(true);
    setInput(task.text);
    setCurrentTask(task);
  };

  // UPDATE TASK
  const updateTask = () => {
    setTasks(prevTasks => 
      prevTasks.map((task) => (task.id === currentTask.id ? { ...task, text: input } : task))
    );
    setIsEditing(false);
    setInput('');
  };

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1 className="title">SAIKET TRACKER</h1>
        <div className="input-group">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Plan your next task..."
          />
          <button onClick={isEditing ? updateTask : addTask} className="action-btn">
            {isEditing ? 'Update' : 'Add Task'}
          </button>
        </div>

        <ul className="task-list">
          {/* Safety Check: Only map if tasks is an array and has items */}
          {Array.isArray(tasks) && tasks.length > 0 ? (
            tasks.map((task) => (
              <li key={task.id} className="task-item">
                <span className="task-text">{task.text}</span>
                <div className="btn-group">
                  <button className="edit-btn" onClick={() => editTask(task)}>Edit</button>
                  <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
              </li>
            ))
          ) : (
            <p style={{textAlign: 'center', color: '#888'}}>No tasks added yet.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Task3;
