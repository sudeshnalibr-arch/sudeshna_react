import React, {useState} from 'react'

export default function ManageTodo() {
   const [todos, setTodos] = useState([]);
  const [inputTodo, setInputTodo] = useState("");

  const addTodo = () => {
    if (inputTodo.trim() === "") return;
    const newTodo = inputTodo.charAt(0).toUpperCase()+inputTodo.split('').splice(1).join('').toLowerCase();
    setTodos([...todos, newTodo]);
    setInputTodo("");
  };

  const removeTodo = (indexToRemove) => {
    setTodos(todos.filter((_, index) => index !== indexToRemove));
  };


  return (
    <>
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Todo List</h2>

      <input
        type="text"
        value={inputTodo}
        onChange={(e) => setInputTodo(e.target.value)}
        placeholder="Enter a new todo"
        style={{
            width:"200px",
            height:"40px",
            marginRight:"20px"
        }}
      />
      <button onClick={addTodo}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ margin: "5px 0" }}>
            {todo}{"  "}
            <button onClick={() => removeTodo(index)}>❌</button>
          </li>
        ))}
      </ul>

    </div>

    </>
    
  )
}
