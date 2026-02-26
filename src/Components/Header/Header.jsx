import React from 'react'

import './Header.css'

const Header = () => {
  return (
    <section className='h-wrapper'> 
    <div className=' flexCenter paddings innerwidth h-container'>
        <img src="./logo.png" alt="logo" className='logo' width={100} />
       <div className='flexCenter h-menu'>
        <a href="">Residencies</a>
        <a href="">Contact</a>
        <a href="">Get Started</a>
        <button className='btn'>Contact</button>
        </div>
        </div></section>
  )
}

export default Header