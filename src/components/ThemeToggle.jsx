import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button 
      className="theme-toggle" 
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <div className={`toggle-track ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="toggle-thumb">
          {isDarkMode ? (
            <Moon size={14} className="moon-icon" />
          ) : (
            <Sun size={14} className="sun-icon" />
          )}
        </div>
        <span className="toggle-icon sun-icon-large">☀️</span>
        <span className="toggle-icon moon-icon-large">🌙</span>
      </div>
    </button>
  );
};

export default ThemeToggle;