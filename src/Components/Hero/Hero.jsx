import React from 'react'
import './Hero.css'
import profile from '/public/mee.jpg'
const Hero = () => {
  return (
    <div id='hero' className='hero'>
        <img src={profile} alt="" />
        <h1> <span>I'm Bheemireddy Harsitha</span>, Java Full Stack Developer</h1>
        <p>Passionate Software Developer skilled in React.js, Java, Spring Boot, and SQL. I create responsive, scalable applications by blending clean frontend design with strong backend expertise.</p>
            <div className="hero-action">
                <div className="hero-connect"><a className='anchor-link' offset={50} href='#contact'><p onClick={()=>setMenu("home")} >Contact with mee</p> </a></div>
        {/* <div className="hero-resume">My resume</div> */}
         <div className="hero-resume">
           <a href="////C:/Users/harsh/Downloads/harshitha_resume" target="_blank" rel="noopener noreferrer">
            My Resume
            </a>
        </div>
      </div>
    
    </div>
  )
}
export default Hero
