import React from 'react'
import '../css/videoPlayer.css'
import video from '../assets/video.mp4'
import like_icon from '../assets/like.png'
import dislike_icon from '../assets/dislike.png'
import save_icon from '../assets/save.png'
import share_icon from '../assets/share.png'
import anis from '../assets/anis.jpeg'

const VideoPlayer = () => {
  return (
    <div className='play-video'>
        <div className="video-card">
        <iframe src={video} frameBorder="0" autoPlay controls muted></iframe>
        <h3>Meme Tonight</h3>
        <div className="video-info">
          <p>193K views &bull; 3 days ago</p>
          <div className="video-stats">
              <img src={like_icon} alt="" /><span>7K</span>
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
