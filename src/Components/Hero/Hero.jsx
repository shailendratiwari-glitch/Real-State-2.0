import React from 'react';
import './Hero.css';
import { HiLocationMarker } from 'react-icons/hi';
import CountUp from 'react-countup'; // Corrected capitalization

const Hero = () => {
  return (
    <section className='hero-wrapper'>
      <div className='paddings innerWidth flexCenter hero-container'>
        
        {/* LEFT SIDE */}
        <div className='flexColStart hero-left'>
          <div className='hero-title'>
            <div className='orange-circle' />
            <h1>
              Discover <br /> 
              Most Suitable <br /> 
              Property
            </h1>
          </div>

          <div className='flexColStart hero-des'>
            <span className='secondaryText'>Find your dream home with us. We offer a wide range of properties to suit every lifestyle and budget.</span>
            <span className='secondaryText'>Start your journey to homeownership today!</span>
          </div>

          <div className='search-bar flexCenter'>
            <HiLocationMarker color='var(--blue)' size={25} />
            <input type="text" placeholder='Search for location' />
            <button className='btn'>Search</button>
          </div>

          {/* STATS - Moved inside hero-left for correct layout alignment */}
          <div className="flexCenter stats">
            <div className="flexColCenter stat">
              <span>
                <CountUp start={8800} end={9000} duration={4} />
                <span>+</span>
              </span>
              <span className='secondaryText'>Premium Products</span>
            </div>

            <div className="flexColCenter stat">
              <span>
                <CountUp start={1950} end={2000} duration={4} />
                <span>+</span>
              </span>
              <span className='secondaryText'>Happy Customers</span>
            </div>

            <div className="flexColCenter stat">
              <span>
                <CountUp end={28} duration={4} />
                <span>+</span>
              </span>
              <span className='secondaryText'>Award Winning</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className='flexCenter hero-right'>
          <div className='image-container'>
            <img src="./hero-image.png" alt="hero" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;