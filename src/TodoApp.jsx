import React, { useState } from 'react';

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'

  // Add a new task
  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  // Toggle completion status
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Derived State: Filtering the list
  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  // Derived State: Counting
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Todo List</h1>
      
      {/* Input Section */}
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Add a new task..."
      />
      <button onClick={addTask}>Add</button>

      {/* Stats Section */}
      <div style={{ margin: '15px 0' }}>
        <p>✅ Completed: <strong>{completedCount}</strong></p>
        <p>⏳ Pending: <strong>{pendingCount}</strong></p>
      </div>

      {/* Filter Controls */}
      <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>

      {/* Task List */}
      <ul>
        {filteredTasks.map(task => (
          <li 
            key={task.id} 
            onClick={() => toggleTask(task.id)}
            style={{ 
              textDecoration: task.completed ? 'line-through' : 'none',
              cursor: 'pointer'
            }}
          >
            {task.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;