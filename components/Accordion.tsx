
import React from 'react';
import Icon from './Icon';

interface AccordionProps {
    title: string;
    isOpen: boolean;
    onToggle: () => void;
    children: React.ReactNode;
    progress?: number;
}

const Accordion: React.FC<AccordionProps> = ({ title, isOpen, onToggle, children, progress }) => {
    const contentRef = React.useRef<HTMLDivElement>(null);
    const isComplete = progress === 100;

    return (
        <div className="content-card rounded-lg overflow-hidden shadow-md">
            <button
                aria-expanded={isOpen}
                className="accordion-header w-full text-right p-5 flex flex-col text-lg sm:text-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-100 focus:outline-none"
                onClick={onToggle}
            >
                <div className="flex justify-between items-center w-full">
                    <span className="flex items-center gap-2 text-right">
                        {isComplete && <Icon name="check-circle-2" className="text-[--accent-green]" />}
                        {title}
                    </span>
                    <Icon name="chevron-down" className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
                {progress !== undefined && progress > 0 && (
                     <div className="w-full bg-gray-200 rounded-full h-1.5 dark:bg-gray-700 mt-3">
                         <div className="bg-[--accent-green] h-1.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                     </div>
                )}
            </button>
            <div
                ref={contentRef}
                className="accordion-content"
                style={{ maxHeight: isOpen ? contentRef.current?.scrollHeight + "px" : undefined }}
            >
                <div className="p-5 border-t border-gray-200 space-y-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Accordion;
