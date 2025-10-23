import React from 'react';
import Icon from './Icon';

interface ReminderProps {
    children: React.ReactNode;
}

const Reminder: React.FC<ReminderProps> = ({ children }) => {
    return (
        <div className="mb-6 p-4 border-r-4 border-[--accent-green] bg-green-50 dark:bg-slate-800 rounded-lg shadow-md flex items-start gap-4">
            <Icon name="brain-circuit" className="w-8 h-8 text-[--accent-green] flex-shrink-0 mt-1" />
            <div>
                <h3 className="text-lg font-bold section-header mb-1">رسالة من مساعدك الذكي</h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm">{children}</p>
            </div>
        </div>
    );
};

export default Reminder;
