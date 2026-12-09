import '../css/sidebar.css'
import home from '../assets/home.png'
import gaming from '../assets/game_icon.png'
import automobiles from '../assets/automobiles.png'
import sports from '../assets/sports.png'
import entertainment from '../assets/entertainment.png'
import tech from '../assets/tech.png'
import music from '../assets/music.png'
import blogs from '../assets/blogs.png'
import news from '../assets/news.png'
import mrBeast from '../assets/mrBeast.png'
import nastya from '../assets/nastya.png'
import sony from '../assets/sony.png'
import tseries from '../assets/t-series.png'
import stockes from '../assets/stockes.png'
import cocomelon from '../assets/cocomelon.png'
import { useEffect, useState } from 'react'
import { API_KEY } from '../api'


const Sidebar = ({sidebar,category,setCategory}) => {
   

  return (
    <div className={`sidebar ${sidebar?'':'smaller-sidebar'} `}>
      <div className="category-links">
        <div className={`${category===0?"active":""}`} onClick={()=>setCategory(0)}>
            <img src={home} alt="" /><p>Home</p>
        </div>
        <div className={`${category===20?"active":""}`} onClick={()=>setCategory(20)}>
            <img src={gaming} alt="" /><p>Gaming</p>
        </div>
        <div className={`${category===2?"active":""}`} onClick={()=>setCategory(2)}>
            <img src={automobiles} alt="" /><p>Automobiles</p>
        </div>
        <div className={`${category===17?"active":""}`} onClick={()=>setCategory(17)}>
            <img src={sports} alt="" /><p>Sports</p>
        </div>
        <div className={`${category===24?"active":""}`} onClick={()=>setCategory(24)}>
            <img src={entertainment} alt="" /><p>Entertainment</p>
        </div>
        <div className={`${category===28?"active":""}`} onClick={()=>setCategory(28)}>
            <img src={tech} alt="" /><p>Technology</p>
        </div>
        <div className={`${category===10?"active":""}`} onClick={()=>setCategory(10)}>
            <img src={music} alt="" /><p>Music</p>
        </div>
        <div className={`${category===22?"active":""}`} onClick={()=>setCategory(22)}>
            <img src={blogs} alt="" /><p>Blogs</p>
        </div>
        <div className={`${category===25?"active":""}`} onClick={()=>setCategory(25)}>
            <img src={news} alt="" /><p>News</p>
        </div>
        
      </div>
      <hr/>
      <div className="subscribed-channels">
        <h3>Subscribed</h3>
        <div>
            <img src={mrBeast} alt="" /><p>MrBeast</p>
        </div>
        <div>
            <img src={sony} alt="" /><p>Sony</p>
        </div>
        <div>
            <img src={stockes} alt="" /><p>The Stockes</p>
        </div>
        <div>
            <img src={nastya} alt="" /><p>Like Nastya</p>
        </div>
        <div>
            <img src={tseries} alt="" /><p>T-Series</p>
        </div>
        <div>
            <img src={cocomelon} alt="" /><p>Cocomelon</p>
        </div>
        
      </div>
    </div>
  )
}

export default Sidebar
