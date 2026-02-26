import React from 'react';
import './index.css';
import './App.css';
import Header from './Components/Header/Header';
import Hero from './Components/Hero/Hero';
import Companies from './Components/Companies/Companies';
import Resedencies from './Components/Residencies/Residencies';
import Value from './Components/Value/Value';
import Contact from './Components/Contact/Contact';
import GetStarted from './Components/GetStarted/GetStarted';
import Footer from './Components/Footer/Footer';

const App = () => {
  return (
    <div className="app">
      <div>
        <div className="white-gradient" />
        <Header />
        <Hero />
      </div>
      <Companies />
      <Resedencies />
      <Value />
      <Contact/>
      <GetStarted/>
      <Footer/>
    </div>
  );
};

export default App;