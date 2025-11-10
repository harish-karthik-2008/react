import React from 'react'
import { Link } from 'react-router-dom'; 

function Login() {
        const loginitems = [
            {id:1,title:"Profile",},
            {id:2,title:"page",},
        ];
  return (
    <div>
        <h1>login page</h1>
        <ul>
            {loginitems.map((items)=>(
                <li key={items.id}>
                    <Link to={'/dashboard/${items.id}'}>
                    <h2>{items.title}</h2>
                    </Link>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Login