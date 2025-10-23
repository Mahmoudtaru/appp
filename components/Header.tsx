
import React from 'react';
import Icon from './Icon';

interface HeaderProps {
    theme: 'light' | 'dark';
    onThemeToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, onThemeToggle }) => {
    return (
        <header className="bg-gradient-to-r from-[--accent-green] to-[--accent-navy] p-4 shadow-lg flex justify-between items-center sticky top-0 z-40">
            <div className="text-center flex-grow">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-wider" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.2)' }}>
                    Smarter With AI
                </h1>
            </div>
            <button id="theme-toggle" onClick={onThemeToggle} className="p-2 rounded-full text-white hover:bg-white/20 transition-colors">
                <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
        </header>
    );
};

export default Header;
