import React, { useEffect, useState } from 'react'

import Spinner from './Spinner'
import useGif from '../hooks/useGif';

const API_KEY=process.env.REACT_APP_GIPHY_API_KEY;

const Tag = () => {

    const [tag,setTag] =useState("car");
    
    const {gif,loading,fetchData}=useGif(tag);

    function clickHandler() {
        fetchData();
    }

 


  return (
    <div className='w-1/2 bg-blue-500 mx-auto rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px] py-[30px]'>
      <h1 className='text-3xl uppercase underline font-bold'>Random {tag} Gif</h1>
      {
  loading ? (<Spinner />) : (<img src={gif} alt="gif" width="450" />)
}

      <input 
      onChange={(event)=>setTag(event.target.value)}
      className='w-10/12 text-xl py-2 rounded-lg font-bold'
      type="text" 
      name="tag" 
      id="tag"
      value={tag} /> 

      <button className='w-10/12 bg-white text-xl py-2 rounded-lg font-bold'
    onClick={clickHandler}>
        Generate
      </button>
    </div>
  )
}

export default Tag
