import React, { useState } from 'react'
import './app.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Video from './pages/Video'
const App = () => {
    const [sidebar,setSidebar] = useState(true);


  return (
    <div>
      <Navbar setSidebar={setSidebar}/>
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar} />}/>
        <Route path='/video/:category/:videoId' element={<Video/>}/>
      </Routes>
    </div>
  )
}

export default App
