import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import LogoReveal from './components/LogoReveal';
import Portfolio from './components/Portfolio';
import Clients from './components/Clients';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <Header />
        <Hero />
        <LogoReveal />
        <Portfolio />
        <Clients />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;