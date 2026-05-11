import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-surface/80 dark:bg-surface-container-high/80 backdrop-blur-xl docked full-width top-0 sticky z-50 border-b border-outline-variant/30 shadow-sm flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max mx-auto">
      <div className="font-display-xl text-headline-md tracking-tighter text-primary dark:text-inverse-primary">
        DignityGifts
      </div>
      <ul className="hidden md:flex space-x-8 space-x-reverse items-center">
        <li><a className="text-primary dark:text-inverse-primary font-bold border-b-2 border-primary pb-1" href="#">Campaigns</a></li>
        <li><a className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors hover:bg-primary/5 dark:hover:bg-inverse-primary/5 transition-all duration-300 px-3 py-2 rounded-lg" href="#">Volunteering</a></li>
        <li><a className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors hover:bg-primary/5 dark:hover:bg-inverse-primary/5 transition-all duration-300 px-3 py-2 rounded-lg" href="#">About</a></li>
        <li><a className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors hover:bg-primary/5 dark:hover:bg-inverse-primary/5 transition-all duration-300 px-3 py-2 rounded-lg" href="#">Impact</a></li>
      </ul>
      <button 
        onClick={() => navigate('/login')}
        className="bg-primary text-on-primary px-6 py-3 rounded-full font-label-caps text-label-caps hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm active:scale-95 duration-200 ease-in-out"
      >
        Donate Now
      </button>
    </nav>
  );
};

export default Header;
