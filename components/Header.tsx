
import React from 'react';
import Button from './Button';
import { HERO_CHARACTERS } from '../constants';

interface HeaderProps {
  onMenuClick: () => void;
  onBuyClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, onBuyClick }) => {
  return (
    <header className="relative bg-warm-blue border-b-2 border-black overflow-hidden">
      {/* Navigation */}
      <nav className="container mx-auto px-4 py-6 flex justify-between items-center relative z-20">
        <Button variant="outline" className="text-xl" onClick={onMenuClick}>Menu</Button>
        <div className="text-5xl animate-bounce cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>🍪</div>
        <Button className="text-xl" onClick={onBuyClick}>Buy $JAMMY</Button>
      </nav>

      {/* Hero Content */}
      <div className="container mx-auto px-4 pt-12 pb-32 text-center relative z-10">
        <h1 className="font-display text-7xl md:text-9xl leading-none text-stroke uppercase mb-8 drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
          The Jammy<br/>Gathering
        </h1>
        <p className="font-display text-white text-xl md:text-2xl uppercase tracking-widest mb-12 max-w-2xl mx-auto drop-shadow-md">
          JammyNFTs is a global IP focused on spreading joy, creativity, and sweet vibes.
        </p>

        {/* Hero Characters */}
        <div className="relative h-64 mt-12 flex justify-center items-end -space-x-10">
          {HERO_CHARACTERS.map((char, index) => (
            <img 
              key={char.id}
              alt={char.name}
              src={char.image}
              title={char.name}
              className={`w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-black bg-white object-cover transform hover:scale-110 transition-transform cursor-pointer shadow-hard
                ${index === 1 ? 'z-20 scale-110 -mb-4 rotate-6' : 'z-10 ' + (index === 0 ? '-rotate-12' : '-rotate-6')}`}
              onClick={() => alert(`Hello! I'm ${char.name}!`)}
            />
          ))}
        </div>
      </div>

      {/* Wave/Zigzag Divider */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-background-light clip-zigzag"></div>
    </header>
  );
};

export default Header;
