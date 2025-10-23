import React, { useState, useEffect, useMemo } from 'react';
import { WeekData, Lecture } from '../../types';
import Accordion from '../Accordion';
import Icon from '../Icon';
import Reminder from '../Reminder';
import GlobalProgressBar from '../GlobalProgressBar';

const lecturesData: WeekData[] = [
    { 
        title: "الأسبوع الأول: مدخل إلى عالم الذكاء الاصطناعي", 
        lectures: [
            { title: "دليلك لعالم الذكاء الاصطناعي", url: "https://t.me/c/2947009490/2/111" },
            { title: "امكانيات Chatgpt و Gemini", url: "https://t.me/c/2947009490/2/168" },
            { title: "مصطلحات مهمة", url: "https://t.me/c/2947009490/2/352" }
        ],
        guides: [
            { title: "دليلك لعالم الذكاء الاصطناعي", url: "https://drive.google.com/file/d/1XB5D-dpaAVJA3_E-keRZOXelZetVJpOm/view?usp=sharing" },
            { title: "الدليل الشامل لهندسة الأوامر", url: "https://drive.google.com/file/d/1LZX_nl6HVji7ECO6JtKJ_F1wJxoz7IF7/view?usp=sharing" },
            { title: "Chatgpt كل ما تحتاج معرفته", url: "https://drive.google.com/file/d/1goaRvUC_mKWCDlNmJCeP3RivxtepEoL5/view?usp=sharing" },
            { title: "Gemini كل ما تحتاج معرفته", url: "https://drive.google.com/file/d/1VlEvo5AA4uTznymL2tC8USlRFF4N4PAY/view?usp=sharing" }
        ]
    },
    { 
        title: "الأسبوع الثاني: البحث وبناء مساعد شخصي", 
        lectures: [
            { title: "البحث في عصر الـ AI", url: "https://t.me/c/2947009490/2/169" },
            { title: "دليلك لبناء مساعد شخصي", url: "https://t.me/c/2947009490/2/182" }
        ],
        guides: [
            { title: "البحث في عصر الـ AI", url: "https://drive.google.com/file/d/1HhHulHiHBm6o7c7Yv8yQ1pPSECiWitYk/view?usp=sharing" },
            { title: "دليلك لبناء مساعد شخصي", url: "https://drive.google.com/file/d/1-XK3ID_S5NGh--tyanF623yxcU6rvBQI/view?usp=sharing" }
        ]
    },
    { 
        title: "الأسبوع الثالث: التعلم الفعال والانفوجرافيك", 
        lectures: [
            { title: "التعلم في عصر الـ AI", url: "https://t.me/c/2947009490/2/184" },
            { title: "انفوجرافيك احترافي", url: "https://t.me/c/2947009490/2/353" },
        ],
        guides: [
            { title: "التعلم في عصر الـ AI", url: "https://drive.google.com/file/d/1X8k3Q4kzHiqvMy64y3mKLuZ1zSa9XWHO/view?usp=sharing" },
            { title: "انفوجرافيك احترافي", url: "https://drive.google.com/file/d/1Mrs1dokNwlXZygBWNZnqbI1T0fmC-VCi/view?usp=sharing" }
        ]
    },
    { 
        title: "الأسبوع الرابع: صناعة الصوت", 
        lectures: [{ title: "ازاي تعمل صوت احترافي", url: "https://t.me/c/2947009490/2/359" }], 
        guides: [{ title: "الدليل الشامل لجميع المحاضرات", url: "https://drive.google.com/drive/folders/1f6wTxSAmAMpPQDVZBFT0_jvse5SXwPoV?usp=sharing" }]
    },
    { 
        title: "الأسبوع الخامس: صناعة الصور الاحترافية", 
        lectures: [{ title: "صور احترافية", url: "https://t.me/c/2947009490/2/454" }], 
        guides: [{ title: "الدليل الشامل لعمل صور احترافية", url: "https://drive.google.com/file/d/1uOyFmbK0FwjE9J1Qru1VYHKgXl0iEKnC/view?usp=sharing" }]
    },
    { 
        title: "الأسبوع السادس: صناعة الفيديو الاحترافي", 
        lectures: null, 
        guides: null
    },
    { 
        title: "الأسبوع السابع: تطبيقات الذكاء الاصطناعي", 
        lectures: null, 
        guides: null
    },
    { 
        title: "الأسبوع الثامن: المشروع النهائي", 
        lectures: null, 
        guides: null 
    },
];

const LECTURE_COMPLETION_KEY = 'lectureCompletionStatus';

const LecturesTab: React.FC = () => {
    const [openWeek, setOpenWeek] = useState<string | null>(lecturesData[0]?.title || null);
    const [completedLectures, setCompletedLectures] = useState<Record<string, boolean>>(() => {
        try {
            const saved = localStorage.getItem(LECTURE_COMPLETION_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.error("Failed to parse lecture completion status from localStorage", error);
            return {};
        }
    });

    useEffect(() => {
        localStorage.setItem(LECTURE_COMPLETION_KEY, JSON.stringify(completedLectures));
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }, [completedLectures]);
    
    useEffect(() => {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }, [openWeek]);

    const handleToggleWeek = (title: string) => {
        setOpenWeek(prev => (prev === title ? null : title));
    };

    const handleToggleLecture = (lectureKey: string) => {
        setCompletedLectures(prev => ({
            ...prev,
            [lectureKey]: !prev[lectureKey]
        }));
    };

    const { totalLecturesCount, totalCompletedLectures } = useMemo(() => {
        let total = 0;
        let completed = 0;
        lecturesData.forEach(week => {
            if (week.lectures) {
                total += week.lectures.length;
                week.lectures.forEach(lecture => {
                    if (completedLectures[`${week.title}-${lecture.title}`]) {
                        completed++;
                    }
                });
            }
        });
        return { totalLecturesCount: total, totalCompletedLectures: completed };
    }, [completedLectures]);

    const overallProgress = totalLecturesCount > 0 ? (totalCompletedLectures / totalLecturesCount) * 100 : 0;

    const reminderText = "تذكير بنظامنا الأسبوعي: المحاضرات المسجلة متاحة لك على مدار الأسبوع. وفي نهاية كل أسبوع، نلتقي في سيشن لايف للإجابة على استفساراتك، مناقشة تطبيقات جديدة، وتعميق فهمك للمحتوى. جهّز أسئلتك!";

    return (
        <div className="space-y-6">
            <Reminder>{reminderText}</Reminder>
             <GlobalProgressBar 
                title="إجمالي تقدم المحاضرات"
                progress={overallProgress}
                completedCount={totalCompletedLectures}
                totalCount={totalLecturesCount}
                icon="book-open-check"
            />
            <div className="space-y-4">
                {lecturesData.map(week => {
                    const totalLectures = week.lectures?.length || 0;
                    const completedCount = week.lectures?.filter(l => completedLectures[`${week.title}-${l.title}`]).length || 0;
                    const progress = totalLectures > 0 ? Math.round((completedCount / totalLectures) * 100) : 0;

                    return (
                        <Accordion
                            key={week.title}
                            title={week.title}
                            isOpen={openWeek === week.title}
                            onToggle={() => handleToggleWeek(week.title)}
                            progress={progress}
                        >
                            <div className="space-y-6">
                                <div>
                                    <h4 className="subsection-title flex items-center gap-2"><Icon name="play-circle" /> مشاهدة المحاضرات</h4>
                                    {week.lectures && week.lectures.length > 0 ? (
                                        <ul className="space-y-2 mt-4">
                                            {week.lectures.map((lecture, index) => {
                                                const lectureKey = `${week.title}-${lecture.title}`;
                                                const isCompleted = !!completedLectures[lectureKey];
                                                return (
                                                    <li key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
                                                        <input
                                                            type="checkbox"
                                                            id={`lecture-${week.title.replace(/\s/g, '-')}-${index}`}
                                                            checked={isCompleted}
                                                            onChange={() => handleToggleLecture(lectureKey)}
                                                            className="h-5 w-5 rounded border-gray-300 cursor-pointer flex-shrink-0"
                                                        />
                                                        <div className="flex-grow flex justify-between items-center flex-wrap gap-2">
                                                            <label
                                                                htmlFor={`lecture-${week.title.replace(/\s/g, '-')}-${index}`}
                                                                className={`text-lg cursor-pointer ${isCompleted ? 'line-through text-gray-500' : ''}`}
                                                            >
                                                                {lecture.title}
                                                            </label>
                                                            <a
                                                                href={lecture.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="bg-[--accent-navy] text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition-all transform hover:scale-105 dark:bg-[--accent-green] dark:text-[--accent-navy] dark:font-semibold"
                                                                aria-label={`Open lecture for ${lecture.title}`}
                                                            >
                                                                <Icon name="play-circle" className="w-4 h-4" />
                                                                <span>مشاهدة</span>
                                                            </a>
                                                        </div>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    ) : week.title === "الأسبوع الثامن: المشروع النهائي" ? (
                                        <p className="text-gray-700 dark:text-gray-300 text-center p-4">
                                            هذا الأسبوع مخصص للمشروع النهائي ولا توجد به محاضرات جديدة.
                                        </p>
                                    ) : (
                                        <p className="text-gray-600 dark:text-gray-400 text-center p-4">المحاضرة ستكون متاحة قريباً بإذن الله.</p>
                                    )}
                                </div>

                                <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <h4 className="subsection-title flex items-center gap-2"><Icon name="book-text" /> أدلة الأسبوع</h4>
                                    {week.guides && week.guides.length > 0 ? (
                                        <ul className="space-y-2 mt-4">
                                            {week.guides.map((guide, index) => (
                                                <li key={index}>
                                                    <a href={guide.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-colors w-full">
                                                        <Icon name="file-text" className="w-5 h-5 text-[--accent-green] flex-shrink-0" />
                                                        <span className="flex-grow">{guide.title}</span>
                                                        <Icon name="external-link" className="w-5 h-5 text-gray-400" />
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-gray-600 dark:text-gray-400 text-center p-4">سيتم إضافته قريباً بإذن الله.</p>
                                    )}
                                </div>
                            </div>
                        </Accordion>
                    );
                })}
            </div>
        </div>
    );
};

export default LecturesTab;