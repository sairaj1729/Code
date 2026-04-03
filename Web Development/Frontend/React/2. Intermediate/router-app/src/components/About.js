import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

    const naviate=useNavigate();

    function clickHandler(){
        naviate('/support') ;
    }
  return (
    <div>
        <div>
        this is about page
        </div>
        <button onClick={clickHandler}>go to support</button>
        
    </div>
  )
}

export default About
