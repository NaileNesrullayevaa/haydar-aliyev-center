
import { Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/footer/Footer'
import Header from './components/header/Header'
import Home from './pages/home/Home'
import MyRouter from './routes/MyRouter'

function App() {

  return (
    <><Header/><MyRouter/><Footer/></>
  )
}

export default App
