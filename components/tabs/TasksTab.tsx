import React, { useState, useEffect, useMemo } from 'react';
import { TaskData } from '../../types';
import Icon from '../Icon';
import Reminder from '../Reminder';
import GlobalProgressBar from '../GlobalProgressBar';

const tasksData: TaskData[] = [
    { title: "تاسكات الأسبوع الأول", tasks: ["تجربة 2 Custom gpt مختلفين على Chatgpt.", "مشاركة برومبت احترافي استخدمته وأعطى نتائج جيدة."] },
    { title: "تاسكات الأسبوع الثاني", tasks: ["عمل بحث شامل عن موضوع من اهتمامك ومشاركته.", "مشاركة رابط المساعد الشخصي الذي قمت ببنائه."] },
    { title: "تاسكات الأسبوع الثالث", tasks: ["إنشاء ومشاركة Notebook على NotebookLM لموضوع تقوم بتعلمه.", "تصميم ومشاركة انفوجرافيك واحد على الأقل."] },
    { title: "تاسكات الأسبوع الرابع", tasks: ["إنشاء ومشاركة مقطع صوتي احترافي.", "تجربة تحويل صوت إلى صوت ومشاركة المقطعين.", "تجربة استنساخ صوتك أو أي صوت آخر."] },
    { title: "تاسكات الأسبوع الخامس", tasks: ["عمل 3 صور على الأقل بأفكار مختلفة."] },
    { title: "تاسكات الأسبوع السادس", tasks: ["عمل فيديو احترافي واحد على الأقل + افاتار متكلم."] },
    { title: "تاسكات الأسبوع السابع", tasks: ["عمل تطبيق أو موقع لفكرة أو عمل خاص بك."] },
    { title: "الأسبوع الثامن: المشروع النهائي", tasks: ["عمل فيديو احترافي كامل (لا يقل عن 30 ثانية) مع مشاركة الأدوات المستخدمة."], isFinal: true },
];

const TASK_COMPLETION_KEY = 'taskCompletionStatus';

const TaskCard: React.FC<{ 
    item: TaskData;
    completedTasks: Record<string, boolean>;
    onToggleTask: (taskKey: string) => void;
}> = ({ item, completedTasks, onToggleTask }) => {
    const totalTasks = item.tasks.length;
    const completedCount = item.tasks.filter(task => completedTasks[`${item.title}-${task}`]).length;
    const progress = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;
    const isHighlighted = progress === 100 || !!item.isFinal;

    return (
        <div 
            className="content-card p-6 rounded-lg shadow-md transition-all"
            style={isHighlighted ? { borderTopColor: 'var(--accent-green)' } : {}}
        >
            <h3 className="subsection-title text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Icon name={progress === 100 ? 'check-circle' : (item.isFinal ? 'award' : 'list-checks')} />
                <span>{item.title}</span>
            </h3>
            
            {totalTasks > 0 && (
                 <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700 my-4">
                     <div className="bg-[--accent-green] h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                 </div>
            )}

            <ul className="space-y-4 pt-2">
                {item.tasks.map((task, index) => {
                    const taskKey = `${item.title}-${task}`;
                    const isCompleted = !!completedTasks[taskKey];
                    return (
                        <li key={index} className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                id={`task-${item.title}-${index}`}
                                checked={isCompleted}
                                onChange={() => onToggleTask(taskKey)}
                                className="h-5 w-5 rounded border-gray-300 cursor-pointer"
                            />
                            <label 
                                htmlFor={`task-${item.title}-${index}`}
                                className={`flex-grow cursor-pointer ${isCompleted ? 'line-through text-gray-500' : ''} ${task.includes("ضروري") ? 'font-semibold' : ''}`}
                            >
                               {task}
                            </label>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
};


const TasksTab: React.FC = () => {
    const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(() => {
        try {
            const saved = localStorage.getItem(TASK_COMPLETION_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.error("Failed to parse task completion status from localStorage", error);
            return {};
        }
    });

    useEffect(() => {
        localStorage.setItem(TASK_COMPLETION_KEY, JSON.stringify(completedTasks));
         if (window.lucide) {
            window.lucide.createIcons();
        }
    }, [completedTasks]);

    const handleToggleTask = (taskKey: string) => {
        setCompletedTasks(prev => ({
            ...prev,
            [taskKey]: !prev[taskKey]
        }));
    };

    const { totalTasksCount, totalCompletedTasks } = useMemo(() => {
        let total = 0;
        let completed = 0;
        tasksData.forEach(week => {
            total += week.tasks.length;
            week.tasks.forEach(task => {
                if (completedTasks[`${week.title}-${task}`]) {
                    completed++;
                }
            });
        });
        return { totalTasksCount: total, totalCompletedTasks: completed };
    }, [completedTasks]);

    const overallProgress = totalTasksCount > 0 ? (totalCompletedTasks / totalTasksCount) * 100 : 0;

    const reminderText = "تذكير مهم: إنجاز التاسكات هو أساس تثبيت المعلومة. لو واجهت أي تحدي، لا تتردد في التواصل معنا على جروب التليجرام أو عبر رسالة خاصة. دعمنا لك مستمر طوال الأسبوع! 💚";


    return (
        <div className="space-y-6">
            <Reminder>{reminderText}</Reminder>
            <GlobalProgressBar 
                title="إجمالي تقدم التاسكات"
                progress={overallProgress}
                completedCount={totalCompletedTasks}
                totalCount={totalTasksCount}
                icon="clipboard-check"
            />
            <div className="text-center">
                 <a 
                    href="https://t.me/c/2947009490/3" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white bg-gradient-to-r from-[--accent-green] to-[--accent-navy] hover:opacity-90 font-medium rounded-lg text-lg px-8 py-3 text-center transition-transform transform hover:scale-105 inline-flex items-center justify-center gap-2"
                >
                    <Icon name="send" className="w-5 h-5"/>
                    <span>مشاركة التاسكات على جروب التليجرام</span>
                </a>
            </div>
            <div className="space-y-4">
                {tasksData.map((item, index) => (
                    <TaskCard 
                        key={index} 
                        item={item} 
                        completedTasks={completedTasks}
                        onToggleTask={handleToggleTask}
                    />
                ))}
            </div>
        </div>
    );
};

export default TasksTab;