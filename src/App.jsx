// import { useState } from 'react'
import Header from './components/Header.jsx'
import './App.css'
import Main from './components/Main.jsx'
import Footer from './components/Footer.jsx'

function App() {

  return (
    <div className="app-container">
      <div className="business-card">
        <Header/>
        <Main/>
        <Footer/>
      </div>
    </div>
  )
}

export default App
