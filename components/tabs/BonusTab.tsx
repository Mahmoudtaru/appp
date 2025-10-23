import React, { useState, useEffect } from 'react';
import { ToolCategory } from '../../types';
import Accordion from '../Accordion';
import Icon from '../Icon';
import Reminder from '../Reminder';

const toolsData: ToolCategory[] = [
    { 
        title: "برومبت احترافي", 
        icon: "brain-circuit", 
        tools: [
            { name: "GeneratePrompt.ai", url: "https://generateprompt.ai/" }, 
            { name: "Image to Prompt", url: "https://imageprompt.org/image-to-prompt" },
            { name: "Prompt Engineer (GPT)", url: "https://chatgpt.com/g/g-5XtVuRE8Y-prompt-engineer" }
        ] 
    },
    { 
        title: "صور", 
        icon: "image", 
        tools: [
            { name: "Midjourney", url: "https://www.midjourney.com/" }, 
            { name: "Ideogram", url: "https://ideogram.ai/" }, 
            { name: "Google Gemini", url: "https://gemini.google.com/" },
            { name: "LMArena.ai", url: "https://lmarena.ai/" },
            { name: "Whisk", url: "https://labs.google/fx/tools/whisk?utm_source=substack&utm_medium=email" }
        ] 
    },
    { 
        title: "صوت", 
        icon: "audio-lines", 
        tools: [
            { name: "ElevenLabs", url: "https://elevenlabs.io/" }, 
            { name: "Google AI Studio", url: "https://aistudio.google.com/" }, 
            { name: "Lahajati", url: "https://lahajati.ai/" }, 
            { name: "Minimax", url: "https://www.minimax.io/audio" }
        ] 
    },
    { 
        title: "فيديو", 
        icon: "video", 
        tools: [
            { name: "Runway", url: "https://runwayml.com/" },
            { name: "Flow", url: "https://labs.google/fx/tools/flow/project/ce8fcb35-6af4-4e51-9971-32a76da8aeaf" },
            { name: "Sora", url: "https://sora.com/explore" },
            { name: "Kling", url: "https://app.klingai.com/global/video-to-lip/new" }
        ] 
    },
    { 
        title: "تعلم فعال", 
        icon: "graduation-cap", 
        tools: [
            { name: "NotebookLM", url: "https://notebooklm.google.com/" }, 
            { name: "ChatGPT", url: "https://chat.openai.com/" }, 
            { name: "Perplexity", url: "https://www.perplexity.ai/" }
        ] 
    },
    { 
        title: "بريزنتيشن", 
        icon: "presentation", 
        tools: [
            { name: "Gamma", url: "https://gamma.app/" }, 
            { name: "Tome", url: "https://tome.app/" }, 
            { name: "Beautiful.ai", url: "https://www.beautiful.ai/" }
        ] 
    },
    { 
        title: "وكلاء الذكاء الاصطناعي", 
        icon: "bot", 
        tools: [
            { name: "Genspark", url: "https://www.genspark.com/" }, 
            { name: "Skywork", url: "https://skywork.ai/" }, 
            { name: "Manus", url: "https://manus.ai/" }, 
            { name: "z.ai", url: "https://chat.z.ai/" }
        ] 
    }
];

const ToolCard: React.FC<{ category: ToolCategory }> = ({ category }) => {
    return (
        <div className="content-card p-6 rounded-lg shadow-md">
            <h3 className="subsection-title flex items-center gap-3 text-lg sm:text-xl font-bold">
                <Icon name={category.icon} />
                <span>{category.title}</span>
            </h3>
            <ul className="list-disc list-inside space-y-2 pt-4 text-text-dark dark:text-gray-300">
                {category.tools.map((tool, index) => (
                    <li key={index} className="hover:text-[--accent-green]">
                        <a href={tool.url} target="_blank" rel="noopener noreferrer">{tool.name}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
};


const BonusTab: React.FC = () => {
    const [openAccordion, setOpenAccordion] = useState<string | null>("recommendations");

    useEffect(() => {
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }, [openAccordion]);

    const handleToggle = (title: string) => {
        setOpenAccordion(openAccordion === title ? null : title);
    };

    const reminderText = "ملاحظة هامة: هذا القسم متجدد باستمرار ويضم ترشيحات لأفضل الأدوات والمصادر التي أرى أنها ستضيف قيمة حقيقية لمهاراتك في العمل والدراسة. تفقده دائمًا لاكتشاف الجديد.";

    return (
        <div className="space-y-8">
            <Reminder>{reminderText}</Reminder>
            <div className="space-y-4">
                <Accordion 
                    title="ترشيحاتي الخاصة" 
                    isOpen={openAccordion === "recommendations"} 
                    onToggle={() => handleToggle("recommendations")}
                >
                    <p className="text-gray-600 dark:text-gray-400 text-center p-4">سيتم إضافتها قريباً بإذن الله.</p>
                </Accordion>

                 <Accordion 
                    title="مساعدين شخصيين (GPTs)" 
                    isOpen={openAccordion === "assistants"} 
                    onToggle={() => handleToggle("assistants")}
                >
                    <p className="text-gray-600 dark:text-gray-400 text-center p-4">سيتم إضافتها قريباً بإذن الله.</p>
                </Accordion>
                
                 <Accordion 
                    title="مصادر إضافية للتعلم" 
                    isOpen={openAccordion === "resources"} 
                    onToggle={() => handleToggle("resources")}
                >
                    <p className="text-gray-600 dark:text-gray-400 text-center p-4">سيتم إضافتها قريباً بإذن الله.</p>
                </Accordion>
            </div>
            
            <div>
                <h2 className="page-title text-2xl sm:text-3xl font-bold mb-6 text-center">بنك أدوات الذكاء الاصطناعي</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {toolsData.map((category, index) => (
                        <ToolCard key={index} category={category} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BonusTab;