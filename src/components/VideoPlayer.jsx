import React, { useEffect, useState } from 'react'
import '../css/videoPlayer.css'
import like_icon from '../assets/like.png'
import dislike_icon from '../assets/dislike.png'
import save_icon from '../assets/save.png'
import share_icon from '../assets/share.png'
import anis from '../assets/anis.jpeg'
import { API_KEY } from '../api'
import { numberConverter } from '../api'
import moment from 'moment'

const VideoPlayer = ({videoId}) => {
  const [videoData,setVideoData] = useState(null);
  const getVideoData = async()=>{
    const video_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    await fetch(video_url).then(res=>res.json()).then(data=>setVideoData(data.items[0]));
  }
  useEffect(()=>{
    getVideoData();
  },[])
  return (
    <div className='play-video'>
        <div className="video-card">
        <iframe src={`https://www.youtube.com/embed/${videoId}`} frameBorder="0" allow="accelerometer; 
        autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; 
        web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        <h3>{videoData?videoData.snippet.title:''}</h3>
        <div className="video-info">
          <p>{videoData?numberConverter(videoData.statistics.viewCount):''} views &bull; {videoData?moment(videoData.snippet.publishedAt).fromNow():''}</p>
          <div className="video-stats">
              <img src={like_icon} alt="" /><span>{videoData?numberConverter(videoData.statistics.likeCount):''}</span>
              <img src={dislike_icon} alt="" /><span></span>
              <img src={share_icon} alt="" /><span>Share</span>
              <img src={save_icon} alt="" /><span>Save</span>
          </div>

        </div>
      </div>
      <hr/>
      <div className="publisher">
        <div className="channel-details">
          <img src={anis} alt="" />
          <div className="info">
              <h2>Sean Rii-Topic</h2>
              <h3>2K Subscribers</h3>
          </div>
          <button>Subscribe</button>
        </div>
      </div>
      <div className="video-description">
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure delectus voluptatibus ipsum 
            libero ipsa aliquam! Provident, deleniti mollitia dignissimos saepe dolor error quisquam
            quibusdam, libero obcaecati, quae aspernatur architecto ut!</p>
          <hr/>
          <h4>367 Comments</h4>
          <div className="comment">
              <img src={anis} alt="" />
              <div>
                <h2>@Anis</h2><span>2 hours ago</span>
                <p>banger</p>
                <img src={like_icon} alt="" /><span className='like-count'>0</span>
                <img src={dislike_icon} alt="" />
              </div>              
          </div>
      </div>
      
    </div>
  )
}

export default VideoPlayer
