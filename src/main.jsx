import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'

// Layout o'rniga o'zimizning App.jsx ni chaqiramiz
import App from './App.jsx'
import HomePage from './pages/HomePage'
import ItemPage from './pages/ItemPage'
import Login from './pages/Login.jsx'
import SignUp from './pages/SignUp.jsx'

const router = createBrowserRouter([
  {
    // Bosh sahifa
    path: "/",
    element: <App />, // Layout o'rniga App qo'yildi
    children: [
      {
        index: true, 
        element: <HomePage />
      }
    ]
  },
  {
    // Ichki sahifa 
    path: "/items/:itemId", 
    element: <ItemPage /> 
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/signup",
    element: <SignUp/>
  }
]);

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)