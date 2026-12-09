export const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export const numberConverter = (number)=>{
    if(number>=1000000) return Math.floor(number/1000000)+'M';
    if(number>=1000) return Math.floor(number/1000)+'K';
    else return number;
}