import React from 'react'
import './Contact.css'
import call from '/public/call.png'
import mail from '/public/mail.jpg'
import location from '/public/location.jpg'
const Contact = () => {
     const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "5ccd373f-a732-4124-9cfb-4482e1338d2b");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert("email sent succesfully")
    }
  };
  return (
    <div id='contact' className='contact'>
        <div className='contact-title'>
        <h1>Get in touch</h1>
        <img src="" alt="" />
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h1>Let's Talk</h1>
                <p>I’m open to new opportunities and collaborations. Feel free to reach out—I’ll respond at the earliest.</p>
                <div className="contact-details">
                    <div className="contact-detail">
                        <img src={mail} alt="" />
                        <p>harsitha293608@gmail.com</p>

                    </div>
                    <div className="contact-detail">
                        <img src={call} alt="" />
                        <p>9392456345</p>
                    </div>
                    <div className="contact-detail">
                        <img src={location} alt="" />
                        <p>Bangalore, Karnataka, India</p>
                    </div>
                </div>
            </div>
           <form  onSubmit={onSubmit} className='contact-right'>
             <label htmlFor="">Your Name</label>
                <input type="text" placeholder='Enter your name' name='name' />
                <label htmlFor="">Your Email</label>
                <input type="email" placeholder='Enter your email' name='email' />
            <label htmlFor=""> Write your message here</label>
            <textarea name="message" rows="8" id="" placeholder='Enter your message'></textarea>
            <button type='submit' className='submit'>Submit</button>
           </form>
        </div>
       

    </div>
  )
}

export default Contact

