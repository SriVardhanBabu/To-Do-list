import React from 'react';
import {Routes, Route, Link} from 'react-router-dom';
import { useState } from 'react';
import { useTodo } from './todoProvider';

function Home() {
  const [text, setText]= useState('');
  const { todos , addTodo,toggleTodo,deleteTodo } = useTodo();
  const submitHandler= (e) =>{
    e.preventDefault();
    if(!text.trim()) return;
    addTodo(text);
    setText('');
  };

  return (
    <div style={{padding:"20px"}}> 
    <h2>Todo App</h2> 
      
      <form onSubmit={submitHandler}>
        <label>enter the task :</label>
        <input type="text" placeholder="add todo " value={text} onChange={(e)=> setText(e.target.value)} required /><br/>
        <button type="submit">Add</button>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} >
              <span onClick={() => toggleTodo(todo.id)}
              style={{
                 cursor: 'pointer',
                textDecoration: todo.completed ? 'line-through' : 'none',}}>

                {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)} style={{marginLeft: '10px'}}>Delete</button>
              
            </li>
          ))}
        </ul>
      </form>
    </div>
  );
}

function About() {
  return (
    <div>
      <h3 style={{padding: '20px'}}>simple todo application</h3>
      <Link to = "/" style={{marginLeft: '10px'}}>BACK</Link>
    </div>
  );

}
 
export default function App() {
  return (
    <>
    <nav style = {{padding: '10px',background: "white"}}>
      <Link to = "/" style={{color: '#333', marginRight: '10px'}}>Home</Link>
      <Link to = "/about" style={{color: '#333'}}>About</Link>
    </nav>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
      </Routes>
      </>
    
  );
}