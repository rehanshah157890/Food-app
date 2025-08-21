import React from 'react'
import './footer.css'
import { Assets } from '../../assets/Assets'
const Footer = () => {
  return (
    <div className='footer' id='#footer'>
        <div className="footer-content">
            <div className="footer-left">
                <img src={Assets.logo} alt="" />
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, atque beatae hic accusantium eius eveniet quam exercitationem! Dolores non, sequi dolor, numquam perspiciatis fugiat natus alias, itaque asperiores fugit maxime.</p>
                <div className="social-icon">
                    <img src={Assets.facebook_icon}></img>
                    <img src={Assets.twitter_icon}></img>
                    <img src={Assets.linkedin_icon}></img>
                </div>


            </div>



            <div className="footer-center">
                <h2>Company</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy</li>
                </ul>
            </div>



            <div className="footer-right">
                <h2>Get In Touch</h2>
                <ul>
                    <li>+10-20382038-1</li>
                    <li>mrshah03@gmail.com</li>
                    
                </ul>
            </div>
        </div>
        <hr></hr>
        <p className='copy-right'>The word 'copyright' or the © symbol. A date e.g. 2020. The author's name (the name of an individual (that could be you), multiple individuals, an organization, business, or corporate name). </p>
      
    </div>
  )
}

export default Footer
