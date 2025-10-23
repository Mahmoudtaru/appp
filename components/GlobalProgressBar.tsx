import React from 'react';
import Icon from './Icon';

interface GlobalProgressBarProps {
    title: string;
    progress: number;
    completedCount: number;
    totalCount: number;
    icon: string;
}

const GlobalProgressBar: React.FC<GlobalProgressBarProps> = ({ title, progress, completedCount, totalCount, icon }) => {
    return (
        <div className="content-card p-4 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-2">
                <h3 className="section-header text-lg font-bold flex items-center gap-2">
                    <Icon name={icon} />
                    <span>{title}</span>
                </h3>
                <span className="font-bold text-[--accent-green]">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div className="bg-[--accent-green] h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 text-center">
                {`أكملت ${completedCount} من ${totalCount}`}
            </p>
        </div>
    );
};

export default GlobalProgressBar;
