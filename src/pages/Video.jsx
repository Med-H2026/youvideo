import React from 'react'
import '../css/video.css'
import VideoPlayer from '../components/VideoPlayer'
import Recommended from '../components/Recommended'
import { useParams } from 'react-router-dom'

const Video = () => {
  const {videoId,categoryId} = useParams();
  return (
    <div className='play-container'>
      <VideoPlayer videoId={videoId}/>
      <Recommended key={videoId} categoryId={categoryId}/>
    </div>
  )
}
export default Video
