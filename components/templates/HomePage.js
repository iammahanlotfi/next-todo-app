import React from 'react'
import { useEffect, useState } from "react";

function HomePage() {
    const [todos , setTodos] = useState([]);

  useEffect(() => {
    const fetchTodos = async() => { 
      const res = await fetch("/api/todos");
      const data = await res.json();
      if (data.status === "success") setTodos(data.data.todos);
    };
    fetchTodos();
  }, [] );

  return (
    <div className='home-page'>
        <div className='home-page--todo'>
            <p>Todo</p>
        </div>

             <div className='home-page--inProgress'>
            <p>In progress</p>
        </div>

             <div className='home-page--review'>
            <p>Review</p>
        </div>
             <div className='home-page--done'>
            <p>Done</p>
        </div>
    </div>
  )
}

export default HomePage