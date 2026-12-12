import '../css/recommended.css'
import { useEffect, useState } from 'react'
import { API_KEY, numberConverter } from '../api';
import { Link } from 'react-router-dom';

const Recommended = ({categoryId}) => {
    
    const [recommendedVideoData, setRecommendedVideoData] = useState([]);

    const getRecommendedVideoData = async () => {
        const categoryParam = categoryId && categoryId !== 0 && categoryId !== "0"
            ? `&videoCategoryId=${categoryId}`
            : "";

        const video_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=45&regionCode=US${categoryParam}&key=${API_KEY}`;
        
        await fetch(video_url)
            .then(res => res.json())
            .then(data => {
                if (data.items) {
                    setRecommendedVideoData(data.items);
                } else {
                    console.log("API Error:", data.error);
                    setRecommendedVideoData([]);
                }
            });
    }

    useEffect(() => {
        getRecommendedVideoData();
    }, [categoryId])

    return (
        <div className="recommended">
            {recommendedVideoData.map((item, index) => {
                return (
                    <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className="recommended-video" key={index}>
                        <img src={item.snippet.thumbnails.medium.url} alt="" />
                        <div className="vid-info">
                            <h3>{item.snippet.title}</h3>
                            <h4>{item.snippet.channelTitle}</h4>
                            <h4>{numberConverter(item.statistics.viewCount)} Views</h4>
                        </div>
                    </Link>
                )
            })}
        </div>
    )
}
export default Recommended;