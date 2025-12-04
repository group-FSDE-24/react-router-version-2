import { Outlet } from 'react-router'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
  return (
    <>
      <Header/>
      <Outlet context={{userName:'Sam'}}/>
      <Footer/>
    </>
  )
}

export default App
