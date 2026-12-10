import React from 'react'
import '../css/navbar.css'
import menu_icon from '../assets/menu.png'
import logo from '../assets/logo_youVideo.jpg'
import search_icon from '../assets/search.png'
import upload_icon from '../assets/upload.png'
import more_icon from '../assets/more.png'
import notification_icon from '../assets/notification.png'
import anis from '../assets/anis.jpeg'
import { Link } from 'react-router-dom'

const Navbar = ({setSidebar}) => {
  return (
    <nav>
        <div className="navbar-left">
            <img src={menu_icon} alt="menu image" onClick={()=>setSidebar(prev=>prev===false?true:false)} className='menu-icon'/>
            <Link to='/'><img src={logo} alt="youVideo logo" className='logo' /></Link>
        </div>
        <div className="navbar-middle">
            <input type="text" placeholder='Search' />
            <img src={search_icon} alt="search icon" />
        </div>
        <div className="navbar-right">
            <img src={upload_icon} alt="upload icon" />
            <img src={more_icon} alt="more icon" />
            <img src={notification_icon} alt="notification icon" />
            <img src={anis} alt="Anis photo" className='user-photo' />
        </div>
    </nav>
  )
}

export default Navbar
