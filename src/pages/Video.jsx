import React from 'react'
import '../css/video.css'
import VideoPlayer from '../components/VideoPlayer'
import Recommended from '../components/Recommended'

const Video = () => {
  return (
    <div className='play-container'>
      <VideoPlayer/>
      <Recommended/>
    </div>
  )
}
export default Video
