
import React, {useState, useEffect} from 'react';
import axios from 'axios';
function Image(){
    const [todos, setTodos] = useState([]);
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/todos')
            .then(response => setTodos(response.data));
    }, []);
  return(
    <div>
      {todos.map(todo => (
        <p key={todo.id}>{todo.title}</p>
      ))}
    </div>
  )
}
export default Image;