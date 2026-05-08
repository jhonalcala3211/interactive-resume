import React, { useState } from "react";
import "./App.css";
import Tetris from "./tetrisGame";
// If you install react-tetris later, you can import it here
// import Tetris from "react-tetris";

function App() {
  const [showAchievements, setShowAchievements] = useState(false);
  const [showExperience, setShowExperience] = useState(false);

  return (
    <div className="App">
        <div className="tetris-box" tabIndex={0}>
        <h3>🎮 Tetris Game</h3>
        <Tetris />
      </div>

      <header className="App-header">
        <h1>My Resume</h1>
        <p>Hello, I’m Jhon Kenneth Alcala. Welcome to my interactive resume!</p>

        <div>
          <button onClick={() => setShowAchievements(!showAchievements)}>
            {showAchievements ? "Hide Achievements" : "Show Achievements"}
          </button>
          {showAchievements && (
            <ul>
              <li>🏆</li>
              <li>🏆 </li>
              <li>🏆 </li>
            </ul>
          )}
        </div>

        <div>
          <button onClick={() => setShowExperience(!showExperience)}>
            {showExperience ? "Hide Work Experience" : "Show Work Experience"}
          </button>
          {showExperience && (
            <ul>
              <li>💼 </li>
              <li>💼 </li>
              <li>💼 </li>
            </ul>
          )}
        </div>
      </header>
    </div>
  );
}

export default App;
