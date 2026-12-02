import { Routes, Route } from 'react-router-dom'

//components
import Layout from './components/layout/Layout'

//pages
import HomePage from './pages/HomePage'

//style
import './App.css'

function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  )
}

export default App
