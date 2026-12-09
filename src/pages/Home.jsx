import React, { useState } from 'react'
import '../css/home.css'
import Sidebar from '../components/Sidebar'
import Feed from '../components/Feed'

const Home = ({sidebar}) => {
  const [category,setCategory] = useState(0);

  return (
    <>
      <Sidebar sidebar={sidebar} category={category} setCategory={setCategory}/>
      <div className={`container ${sidebar?"":"larger-container"}`}>
        <Feed category={category}/>
      </div>
      
      
    </>
  )
}

export default Home
