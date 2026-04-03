import React from 'react'
import { useNavigate } from 'react-router-dom'

const Support = () => {
    const naviate=useNavigate();

    function backHandler(){
        naviate(-1) ;
    }
  return (
    <div>
        <div>
        this is support page
        </div>
      <button onClick={backHandler}>go back</button>
        
    </div>
  )
}

export default Support
