import React, { useState } from 'react'
import '../css/navbar.css'
import menu_icon from '../assets/menu.png'
import logo from '../assets/logo_youVideo.jpg'
import search_icon from '../assets/search.png'
import upload_icon from '../assets/upload.png'
import more_icon from '../assets/more.png'
import notification_icon from '../assets/notification.png'
import anis from '../assets/anis.jpeg'
import { Link, useNavigate} from 'react-router-dom'

const Navbar = ({setSidebar}) => {
    const [searchQuery,setSearchQuery] = useState('');
    const navigate = useNavigate();
    const handleSearch = (e)=>{
        e.preventDefault();
        if(searchQuery.trim() === '') return;
        navigate(`/search/${searchQuery}`);
        setSearchQuery('');
    }
  return (
    <nav>
        <div className="navbar-left">
            <img src={menu_icon} alt="menu image" onClick={()=>setSidebar(prev=>prev===false?true:false)} className='menu-icon'/>
            <Link to='/'><img src={logo} alt="youVideo logo" className='logo' /></Link>
        </div>
        <form className="navbar-middle" onSubmit={handleSearch}>
            <input type="text" placeholder='Search' value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)}/>
            <button type='submit'>
                <img src={search_icon} alt="search icon" />
            </button>
        </form>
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
