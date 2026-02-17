import { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todoApp, setTodoApp] = useState([]);

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleClick = () => {
    todo === '' 
      ? alert("Please enter something")
      : setTodoApp([...todoApp, todo])
    setTodo("");
  };

  console.log(todoApp);

  return (
    <div>
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter Something Here"
        value={todo}
        onChange={handleChange}
      />

      <button onClick={handleClick}>Add Todo</button>

      <ol>
        {todoApp.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>
    </div>
  );
}

export default App;






