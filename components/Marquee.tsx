
import React from 'react';

interface MarqueeProps {
  text: string;
  bgColor?: string;
  textColor?: string;
  separator?: string;
  className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ 
  text, 
  bgColor = 'bg-black', 
  textColor = 'text-white', 
  separator = '●',
  className = ''
}) => {
  const repeatedText = `${text} ${separator} `.repeat(15);

  return (
    <div className={`${bgColor} ${textColor} py-2 overflow-hidden border-y-2 border-black ${className}`}>
      <div className="marquee-container">
        <div className="marquee-content font-bold text-sm tracking-widest uppercase">
          {repeatedText}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
