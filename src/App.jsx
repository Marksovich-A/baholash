//components
import Homepage from './components/Homepage'
import Header from './components/Header'
import Footer from './components/Footer'

//style
import './App.css'

function App() {

  return (
    <div className='flex flex-col min-h-screen'>
    <Header/>

    <main className='flex-grow'>
      <Homepage/> 
    </main>

    <Footer/>
    </div>
  )
}

export default App
