import React, { useEffect, useState } from 'react'
import '../css/feed.css'
import thumbnail1 from '../assets/thumbnail1.png'
import thumbnail2 from '../assets/thumbnail2.png'
import thumbnail3 from '../assets/thumbnail3.png'
import thumbnail4 from '../assets/thumbnail4.png'
import thumbnail5 from '../assets/thumbnail5.png'
import thumbnail6 from '../assets/thumbnail6.png'
import thumbnail7 from '../assets/thumbnail7.png'
import thumbnail8 from '../assets/thumbnail8.png'
import { Link } from 'react-router-dom'
import { API_KEY } from '../api'
import { numberConverter } from '../api'
import moment from 'moment'

const Feed = ({category}) => {

  const [data,setData] = useState([]);
  const fetchData = async()=>{
    const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;
    await fetch(videoList_url).then(res=>res.json()).then(data=>setData(data.items))
  }
  useEffect(()=>{
    fetchData();
  },[category])
  
  return (
    <div className='feed'>
      {data.map((card,index)=>{
        return(
          <Link to={`video/${card.snippet.categoryId}/${card.id}`} key={index} className="video-card">
          <img src={card.snippet.thumbnails.medium.url} alt="" />
          <h3>{card.snippet.title}</h3>
          <p>{card.snippet.channelTitle}</p>
          <p>{numberConverter(card.statistics.viewCount)} Views &bull; {moment(card.snippet.publishedAt).fromNow()} </p>
      </Link>
        )
      })}
            
    </div>
  )
}

export default Feed
