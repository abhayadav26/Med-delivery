import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'


const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="Med-Del Logo" />
           <p>  Med-Del is your trusted partner for fast, safe, and reliable medicine delivery. Order online and get your healthcare essentials delivered right to your doorstep.</p>

            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="Facebook" />
                <img src={assets.twitter_icon} alt="Twitter" />
                <img src={assets.linkedin_icon} alt="LinkedIn" />
            </div>

        </div>

        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>Phone: +1 234 567 890</li>
                <li>Email: info@med-del.com</li>
             
            </ul>
        </div>

      </div>
      <hr />

      <p className="footer-copyright">© 2023 Med-Del. All rights reserved.</p>
    </div>
  )
}

export default Footer