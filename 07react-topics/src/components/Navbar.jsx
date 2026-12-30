import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export default function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <nav className={`navbar ${theme}`}>
            <button onClick={toggleTheme} className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors duration-300 hover:cursor-pointer">
                Switch to {theme === 'light' ? 'dark' : 'light'} mode
            </button>
        </nav>
    );
}