import React from 'react';
import { Tab } from '../types';
import Icon from './Icon';

interface BottomNavProps {
    activeTab: Tab;
    onTabChange: (tabId: Tab) => void;
}

interface NavButtonProps {
    tabId: Tab;
    icon: string;
    label: string;
    activeTab: Tab;
    onClick: (tabId: Tab) => void;
}

const NavButton: React.FC<NavButtonProps> = ({ tabId, icon, label, activeTab, onClick }) => {
    const isActive = activeTab === tabId;
    return (
        <button
            onClick={() => onClick(tabId)}
            className={`bottom-tab-button flex flex-col items-center gap-1 text-white/70 hover:text-white w-full p-1 transition-all duration-200 ${isActive ? 'bottom-nav-active' : ''}`}
        >
            <Icon name={icon} className="w-6 h-6" />
            <span className="text-xs">{label}</span>
        </button>
    );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
    const navItems: { tabId: Tab; icon: string; label: string }[] = [
        { tabId: 'home', icon: 'home', label: 'الرئيسية' },
        { tabId: 'lectures', icon: 'book-open', label: 'المحاضرات' },
        { tabId: 'tasks', icon: 'clipboard-list', label: 'التاسكات' },
        { tabId: 'bonus', icon: 'gift', label: 'البونص' },
        { tabId: 'share', icon: 'heart-handshake', label: 'شاركنا' },
    ];

    return (
        <nav className="fixed bottom-0 inset-x-0 bg-gradient-to-r from-[--accent-green] to-[--accent-navy] flex justify-around p-2 z-50 shadow-t-lg">
            {navItems.map(item => (
                <NavButton
                    key={item.tabId}
                    tabId={item.tabId}
                    icon={item.icon}
                    label={item.label}
                    activeTab={activeTab}
                    onClick={onTabChange}
                />
            ))}
        </nav>
    );
};

export default BottomNav;