import React, { useState } from "react";
import "./App.css";

function App() {
  const [userInput, setUserInput] = useState("");
  const [list, setList] = useState([]);
  const addItem = () => {
    if (userInput.trim() === "") 
      return; const newItem = { id: Date.now(),
      value: userInput,
    };
    setList([...list, newItem]);
    setUserInput("");
  };
  const deleteItem = (id) => {
    setList(list.filter((item) => item.id !== id));
  };
    const editItem = (id) => {
    const todo = list.find((item) => item.id === id);
    const editedTodo = prompt("Edit Todo", todo.value);
 
    if (editedTodo !== null && editedTodo.trim() !== "") {
      setList(
        list.map((item) =>
          item.id === id
            ? { ...item, value: editedTodo }
            : item
        )
      );
    }
  };

  return (
    <div className="container">
      <h2>Todo App</h2>
      <div className="input-box">
        <input type="text" placeholder="Enter Todo..."
          value={userInput} onChange={(e) => setUserInput(e.target.value)}/>
        <button onClick={addItem}>Add</button>
      </div>
      <ul>
        {list.map((item) => (
          <li key={item.id}>
            <span>{item.value}</span>
            <div className="btn-group">
              <button className="edit" onClick={() => editItem(item.id)}> Edit</button>
              <button className="delete" onClick={() => deleteItem(item.id)}> Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;