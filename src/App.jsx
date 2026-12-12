import React, { useState } from 'react'
import './app.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Video from './pages/Video'
import Search from './pages/Search'
const App = () => {
    const [sidebar,setSidebar] = useState(true);


  return (
    <div>
      <Navbar setSidebar={setSidebar}/>
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar} />}/>
        <Route path='/video/:categoryId/:videoId' element={<Video/>}/>
        <Route path='/search/:query' element={<Search/>}/>
      </Routes>
    </div>
  )
}

export default App
