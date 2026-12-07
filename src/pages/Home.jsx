import React from 'react'
import '../css/home.css'
import Sidebar from '../components/Sidebar'
import Feed from '../components/Feed'

const Home = ({sidebar}) => {
  return (
    <>
      <Sidebar sidebar={sidebar}/>
      <div className={`container ${sidebar?"":"larger-container"}`}>
        <Feed/>
      </div>
      
      
    </>
  )
}

export default Home
