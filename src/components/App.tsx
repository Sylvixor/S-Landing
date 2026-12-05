import React from 'react';
import Scene from './Scene';
import { buttons, headline } from '../config';

const App: React.FC = () => (
  <>
    {/* The canvas is invisible to screen readers and keyboards; mirror its content here. */}
    <h1 className="sr-only">{headline.join(' ')}</h1>
    <nav className="sr-links" aria-label="Projects">
      {buttons.map(b => (
        <a key={b.url} href={b.url} target="_blank" rel="noopener noreferrer">{b.text}</a>
      ))}
    </nav>
    <Scene />
  </>
);

export default App;
