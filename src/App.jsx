import { Outlet } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div className='flex flex-col min-h-screen'>
      <Header />

      <main className='flex-grow'>
        <div className='max-w-7xl mx-auto p-4 md:p-8'>
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
