import React from 'react'
import '../styles/home.css'
import { FaCircleArrowRight } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";
import farmer1 from "../assets/farmer1.jfif"
import farmer2 from "../assets/farmer2.jfif"
import { FiPlus } from "react-icons/fi";
import { FaPercent } from "react-icons/fa";
import { GoDot } from "react-icons/go";

const Home = () => {
  return (
    <div className='landing-page' >
      <div className='hero-section' >
        <nav className='navbar' >
          <div className='nav-logo' ><h2>agroTech</h2></div>
          <div className='nav-links' >
            <ul>
              <li>Home</li>
              <li>Blog</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className='nav-contacts' >
            <p>+234 806 7199 479</p>
            <p>support@gmail.com</p>
          </div>
        </nav>
        <div className='container' >
          <div className='empty-div'></div>
          <div  className='details-div'>
            <div className='details-left'>
              <div className='content' >
              <span>Sustainable Farming Tech</span>
              <h1>Innovation For The Modern Farmer</h1>
              <p>By integrating advanced machinery into every stage of farming, we help farmers scale operations, cut costs, and achieve consistent results.</p>
              <button>
                Get started <FaCircleArrowRight className='icon' />
              </button>
              </div>
            </div>
            <div className='details-right'>
              <div className='content' >
              <h2>Our Mission</h2>
              <p>Our mission is to empower farmers, agribusinesses, and communities by providing innovative, sustainable, and high-quality agricultural solutions that enhance productivity, ensure food security, and promote environmental stewardship. We are committed to leveraging modern technology, research, and best farming practices to deliver reliable products and services that improve animal health, crop yield, and overall agricultural performance while creating lasting value for our customers and partners.
                </p>
                <button className='lmb' >learn More <FaArrowRightLong className='icon2' /> </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* next section */}
      <div className='About-page' >
        <div className='top' > <button>About Us</button> </div>
        <div className='middle' >
          <div className='short-p'><span> <GoDot />Who We Are at Agroteck </span></div>
          <div className='long-p'>
            <h2>At Agro Tech, we provide a digital platform that connects sellers of farm produce directly with buyers. Our goal is to make agricultural trade easier, faster, and more transparent by creating a reliable space where farmers and vendors can showcase their products and customers can purchase with confidence.</h2>
            <p>We focus on simplifying the buying and selling process, reducing middlemen, and promoting fair pricing within the agricultural market. Agro Tech helps bridge the gap between producers and consumers through technology-driven solutions.</p>
            <button>Learn More <IoIosArrowRoundForward className='learn-more-icon' /> </button>
          </div>
        </div>
        <div className='bottom' >
          <div id='empty-div1' className='block' ></div>
          <div id='filled-div1' className='block' >
            <h2>5< FiPlus  className='e-icon' /></h2>
            <span>Years of Agricultural Innovation</span>
            <p>With over five years of experience in agriculture and digital innovation, Agro Tech understands the real challenges farmers and buyers face. Our experience has shaped a reliable, efficient platform that connects sellers of farm produce directly with trusted buyers.</p>
            </div>
          <div id='empty-div2' className='block' ></div>
          <div id='filled-div2' className='block' >
            <h2>90<FaPercent className='e-icon' /></h2>
            <span>Customers Satisfaction Rate</span>
            <p>We are proud to maintain a 90% customer satisfaction rate, reflecting our commitment to reliability, transparency, and quality service. At Agro Tech, we prioritize seamless transactions and positive experiences for both sellers and buyers, ensuring trust and long-term relationships on our platform.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home