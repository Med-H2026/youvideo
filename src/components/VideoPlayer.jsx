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
import { useParams } from 'react-router-dom'

const VideoPlayer = () => {
  const {videoId} = useParams();
  const [videoData,setVideoData] = useState(null);
  const getVideoData = async()=>{
    const video_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    await fetch(video_url).then(res=>res.json()).then(data=>{
      if(data.items && data.items.length>0){
          setVideoData(data.items[0]);
      }      
    });
  }
  const [channelData,setChannelData] = useState(null);
  const [commentData,setCommentData] = useState([]);
  const getChannelData = async() =>{
    if(!videoData?.snippet?.channelId) return;
    const channel_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${videoData.snippet.channelId}&key=${API_KEY}`;       
      await fetch(channel_url).then(res=>res.json()).then(data=>{
        if(data.items && data.items.length > 0){
          setChannelData(data.items[0]);
        }        
      });

    //fetching for comments
    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${API_KEY}`;
    await fetch(comment_url).then(res=>res.json()).then(data=>setCommentData(data.items));
    
  }
  useEffect(()=>{
    getVideoData();
  },[videoId])
  useEffect(()=>{
    getChannelData();
  },[videoData])
  
  return (
    <div className='play-video'>
        <div className="video-card">
        <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`} frameBorder="0" allow="accelerometer; autoplay;clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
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
          {channelData && <img src={channelData.snippet.thumbnails.medium.url} alt="" />}
          <div className="info">
              <h2>{videoData?videoData.snippet.channelTitle:''}</h2>
              <h3>{channelData?numberConverter(channelData.statistics.subscriberCount):"1M"} Subscribers</h3>
          </div>
          <button>Subscribe</button>
        </div>
      </div>
      <div className="video-description">
          <p>{videoData?videoData.snippet.description.slice(0,450):''}</p>
          <hr/>
          <h4>{videoData?numberConverter(videoData.statistics.commentCount):''} Comments</h4>
          {commentData.map((comment,index)=>{
            return(
              <div className="comment" key={index}>
                <img src={comment.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                <div>
                  <h2>{comment.snippet.topLevelComment.snippet.authorDisplayName}</h2><span>{moment(comment.snippet.topLevelComment.snippet.publishedAt).fromNow()}</span>
                  <p>{comment.snippet.topLevelComment.snippet.textDisplay}</p>
                  <img src={like_icon} alt="" /><span className='like-count'>{numberConverter(comment.snippet.topLevelComment.snippet.likeCount)}</span>
                  <img src={dislike_icon} alt="" />
                </div>              
              </div>
            )
          })}
          
      </div>
      
    </div>
  )
}

export default VideoPlayer
