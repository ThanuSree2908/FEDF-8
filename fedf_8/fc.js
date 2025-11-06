// src/App.jsx
import { useState } from 'react';

function App() {
  // State to hold the list of tasks
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete React assignment', status: 'Pending' },
    { id: 2, text: 'Review JavaScript notes', status: 'Completed' },
    { id: 3, text: 'Practice CSS Flexbox', status: 'Pending' },
  ]);

  // State to hold the value of the new task input
  const [newTaskText, setNewTaskText] = useState('');

  // Function to handle adding a new task
  const handleAddTask = (e) => {
    e.preventDefault(); // Prevent form from reloading the page
    if (newTaskText.trim() === '') return; // Don't add empty tasks

    const newTask = {
      id: Date.now(), // Use a timestamp for a unique ID
      text: newTaskText,
      status: 'Pending',
    };

    setTasks([...tasks, newTask]); // Add the new task to the list
    setNewTaskText(''); // Clear the input field
  };

  // Function to handle deleting a task
  const handleDeleteTask = (taskId) => {
    // Filter out the task with the matching id
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Function to toggle a task's status between 'Pending' and 'Completed'
  const handleToggleStatus = (taskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        // If it's the correct task, flip its status
        return { ...task, status: task.status === 'Pending' ? 'Completed' : 'Pending' };
      }
      return task; // Otherwise, return it unchanged
    }));
  };

  return (
    <>
      <h1>Task Manager</h1>

      {/* Form for adding a new task */}
      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Enter a new task"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* List of tasks */}
      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.id} className={`task-item ${task.status.toLowerCase()}`}>
            
            <div className="task-header">
              <h3>{task.text}</h3>
              <span className={`status ${task.status.toLowerCase()}`}>
                {task.status}
              </span>
            </div>

            <div className="task-actions">
                <button
                    onClick={() => handleToggleStatus(task.id)}
                    className={`toggle-btn ${task.status === 'Pending' ? 'done' : 'pending'}`}
                >
                    {task.status === 'Pending' ? 'Mark as Done' : 'Mark as Pending'}
                </button>
                <button className="edit-btn">✍️ Edit</button>
                <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="delete-btn"
                >
                    🗑️ Delete
                </button>
            </div>

          </div>
        ))}
      </div>
    </>
  );
}

export default App;