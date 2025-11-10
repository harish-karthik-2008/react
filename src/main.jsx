import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { AiFillCustomerService } from "react-icons/ai";
import './index.css'
import App from './App.jsx'
import Dashboard from './page/Dashboard/Dashboard.jsx';   
import Home from './page/Home/Home.jsx';
import Login from './page/login/login.jsx'; 
import {createBrowserRouter,RouterProvider} from "react-router-dom";
const router = createBrowserRouter([
  {path:"/",element:<Home/>},
  {path:"/Dashboard",element:<Dashboard/>},
  {path:"/App",element:<App/>},
  {path:"/dashboard/:id", element: <Login /> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
    <App />
    {/* <AiFillCustomerService /> */}
    <Dashboard />
  </StrictMode>,
)
