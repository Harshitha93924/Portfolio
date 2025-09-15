import React from 'react'
import './Project.css'
import cal from '/public/calculator.png'
import ui from '/public/shopping mall UI.jpeg'
const Projects = () => {
  return (
    <>
      <center><h1>Projects</h1></center>
      <div id='projects' className='main-div'>
        
        {/* Project 1 */}
        <div className="subdiv">
          <h2>1</h2>
          <p>Calculator</p>
          <img src={cal} alt="Calculator Project" />

          {/* Links */}
          <div className="links">
            <a 
              href="https://github.com/Harshitha93924/calculatorApp-using-React.js.git" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            {/* <a 
              href="https://calculator-demo.netlify.app" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Live Demo
            </a> */}
          </div>
        </div>

        {/* Project 2 */}
        <div className="subdiv">
          <h2>2</h2>
          <p>Shopping UI</p>
          <img src={ui} alt="" />

          <div className="links">
            <a href="https://github.com/Harshitha93924/online-shopping-UI-by-using-react.js.git" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            {/* <a href="https://project2-demo.netlify.app" target="_blank" rel="noopener noreferrer">
              Live Demo
            </a> */}
          </div>
        </div>

        {/* Add more projects like this */}
      </div>
    </>
  )
}

export default Projects
