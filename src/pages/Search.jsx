import React, { useEffect, useState } from 'react'
import '../css/search.css'
import '../css/feed.css'
import { Link, useParams } from 'react-router-dom'
import { API_KEY } from '../api'
import moment from 'moment'

const Search = () => {
    const {query} = useParams();
    const [videos,setVideos] = useState([]);
    const [loading,setloading] = useState(true);
    const fetchSearchResults = async () =>{
        setloading(true);
        const url = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&type=video&q=${query}&key=${API_KEY}`;
        await fetch(url).then(res=>res.json()).then(data=>{setVideos(data.items || []); setloading(false);}).catch(()=> setloading(false));
    }
    useEffect(()=>{
        fetchSearchResults();
    },[query])
    if(loading) return <div style={{padding: '20px'}}>Loading...</div>

  return (
    <div className='search'>
        <h2>Results for '{query}'</h2>
        <div className='feed'>
            {videos.length === 0 && <p>No results found</p>}
            {videos.map((item,index)=>{
                const videoId = item.id?.videoId;
                if(!videoId) return null;

                return(
                    <Link key={index} to={`/video/0/${videoId}`} className='video-card'>
                        <img src={item.snippet.thumbnails.medium.url} alt="" />
                        <h3>{item.snippet.title}</h3>
                        <p>{item.snippet.channelTitle}</p>
                        <p>{moment(item.snippet.publishedAt).fromNow()}</p>
                    </Link>
                )
            })}
        </div>
    </div>
  )
}

export default Search
