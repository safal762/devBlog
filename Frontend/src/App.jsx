
import './App.css'
import Header from './components/Header/header'
import Footer from './components/Footer/footer'
import { Outlet } from 'react-router-dom'

function App() {


  return (
    <div>
    <Header/>
     <Outlet/>
      <Footer/>
    </div>
  )
}

export default App
