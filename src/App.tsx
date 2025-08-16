import React from 'react';
import Game2D from './ui2D/Game2D';

function App() {
  const is3D = false; // Toggle between 2D and 3D

  return (
    <div className="App">
      {is3D ? <div>3D UI Placeholder</div> : <Game2D />}
    </div>
  );
}

export default App;
