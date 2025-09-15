import React from 'react'
import './About.css'
import profile from '/public/mee.jpg'
const About = () => {
  return (
          <div id='about' className='about'>
                   <div className="about-title">
                     <h2>About mee</h2>
                   </div>
              <div className="about-sec">
              <div className="about-left">
              <img src={profile} alt="" />
             </div>
             <div className="about-right">
             <div className="about-para">
              <p>Passionate Java Full Stack Developer Skilled in React.js, Java, Spring Boot & SQL Eager to contribute and grow with impactful solutions</p>
              <p>Strong communicator with excellent teamwork and problem-solving skills Adaptable, quick learner, and committed to delivering results</p>
              </div>
             <div className="about-skills">
             <div className="about-skills"><p>HTML&Css</p><hr style={ {width:"70%"}}/></div>
             <div className="about-skills"><p>Java script</p><hr style={ {width:"70%"}}/></div>
             <div className="about-skills"><p>React.js</p><hr style={ {width:"70%"}}/></div>
             <div className="about-skills"><p>Java</p><hr style={ {width:"60%"}}/></div>
             <div className="about-skills"><p>Spring boot</p><hr style={ {width:"50%"}}/></div>
             <div className="about-skills"><p>Sql</p><hr style={ {width:"70%"}}/></div>
              </div>
               </div>
               </div>
               <div className="about-acheivments">
                 
                <div className="about-acheivments">
               <p>Completed Java Full Stack certification and internship, built multiple projects, and self-learned React.js, SQL & Spring Boot solved real-world problems, and achieved strong academic performance in technical subjects.</p>
                </div>
               </div>
              </div>
  )
}

export default About
