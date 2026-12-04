import React, { useState, useEffect } from 'react';
import Scene from './Scene';
import Mobile from './Mobile';
import { buttons, headline } from '../config';

const App: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <>
      {/* The canvas is invisible to screen readers and keyboards; mirror its content here. */}
      <h1 className="sr-only">{headline.join(' ')}</h1>
      <nav className="sr-links" aria-label="Projects">
        {buttons.map(b => (
          <a key={b.url} href={b.url} target="_blank" rel="noopener noreferrer">{b.text}</a>
        ))}
      </nav>
      {isMobile ? <Mobile /> : <Scene />}
    </>
  );
};

export default App;