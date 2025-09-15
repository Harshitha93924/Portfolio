import React from 'react'
import './Footer.css'
const Footer = () => {
  return (
    <div  id='footer' className='footer'>
        <div className="footer-top">
            <div className="footertop-left">
                <img src="b" alt="" />
                <p>Crafting scalable applications with clean frontends, robust Java backends, and optimized SQL databases.</p>
            </div>
            <div className="footertop-right">
                <input type="text" placeholder='Enter your email'  className='footer-email-input'/>
            </div>
            <div className="footer-sub">Subscribe</div>

        </div>
        <hr/>
        <div className="Footer-bottom">
            <div className="footerbottom-left"> © 2025 Harshitha Bheemireddy. All rights reserved.</div>
            <div className="footerbottom-right">
                <p>Term of Services</p>
                <p> Privacy Policy</p>
                <p> Connect with mee</p>
            </div>
        </div>
      
    </div>
  )
}

export default Footer


