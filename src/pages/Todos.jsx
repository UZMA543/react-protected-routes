import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then(res => res.json())
      .then(data => setTodos(data.slice(0,10)));
  }, []);

  const handleClick = (id) => {
    navigate(`/todos/${id}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div>
      <h1>Todos Page</h1>
      <button onClick={handleLogout}>Logout</button>
      <ul>
        {todos.map(todo => (
          <li 
            key={todo.id} 
            onClick={()=>handleClick(todo.id)}
            style={{cursor:"pointer", border:"1px solid #ccc", margin:"5px", padding:"5px"}}
          >
            {todo.title} - {todo.completed ? "Completed" : "Not Completed"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
