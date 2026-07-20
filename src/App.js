import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task.");
      return;
    }
    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
      },
    ]);
    setTask("");
  };
   const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
    const completeTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = true;
    setTasks(newTasks);
  };
    const editTask = (index) => {
    const newText = prompt("Edit your task", tasks[index].text);
   if (newText && newText.trim() !== "") {
      const newTasks = [...tasks];
      newTasks[index].text = newText.trim();
      setTasks(newTasks);
    }
  };
  return (
    <div className="container">
      <h2>To-Do App</h2>
      <div className="inputBox">
        <input
          type="text"
          placeholder="Enter the task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
       <button onClick={addTask}>Add Task</button>
      </div>
      <ul>
          {tasks.map((item, index) => (
          <li key={index}>
            <span
              className={item.completed ? "completed" : ""}
            >
              {item.text}
            </span>
             {!item.completed && (
              <>
                <button onClick={() => editTask(index)}> Edit</button>
                <button onClick={() => deleteTask(index)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;