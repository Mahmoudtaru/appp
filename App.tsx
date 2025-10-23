import React, { useState, useEffect, useCallback } from 'react';
import { Tab } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomeTab from './components/tabs/HomeTab';
import LecturesTab from './components/tabs/LecturesTab';
import TasksTab from './components/tabs/TasksTab';
import BonusTab from './components/tabs/BonusTab';
import ShareTab from './components/tabs/ShareTab';

declare global {
    interface Window {
        lucide: {
            createIcons: () => void;
        };
    }
}

const App: React.FC = () => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [showWelcome, setShowWelcome] = useState<boolean>(true);
    const [activeTab, setActiveTab] = useState<Tab>('home');

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = storedTheme === 'dark' || (!storedTheme && prefersDark) ? 'dark' : 'light';
        setTheme(initialTheme);
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);
    
    useEffect(() => {
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }, [activeTab, showWelcome]);

    const handleThemeToggle = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    const handleStart = () => {
        setShowWelcome(false);
    };

    const handleTabChange = useCallback((tabId: Tab) => {
        setActiveTab(tabId);
        window.scrollTo(0, 0);
    }, []);

    const renderContent = () => {
        switch (activeTab) {
            case 'home': return <HomeTab />;
            case 'lectures': return <LecturesTab />;
            case 'tasks': return <TasksTab />;
            case 'bonus': return <BonusTab />;
            case 'share': return <ShareTab />;
            default: return <HomeTab />;
        }
    };

    if (showWelcome) {
        return <WelcomeScreen onStart={handleStart} />;
    }

    return (
        <div id="app-content">
            <Header theme={theme} onThemeToggle={handleThemeToggle} />
            <main className="container mx-auto p-4 md:p-8 pb-24">
                <div className="tab-content-anim">
                    {renderContent()}
                </div>
            </main>
            <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
    );
};

export default App;