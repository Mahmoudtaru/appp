
import React from 'react';
import { ToolCategory } from '../../types';
import Icon from '../Icon';

const toolsData: ToolCategory[] = [
    { title: "برومبت احترافي", icon: "brain-circuit", tools: [{ name: "GeneratePrompt.ai", url: "https://generateprompt.ai/" }, { name: "ChatGPT", url: "https://chat.openai.com/" }, { name: "Google Gemini", url: "https://gemini.google.com/" }] },
    { title: "صور", icon: "image", tools: [{ name: "Midjourney", url: "https://www.midjourney.com/" }, { name: "Ideogram", url: "https://ideogram.ai/" }, { name: "Bing Image Creator", url: "https://www.bing.com/images/create" }, { name: "Google Gemini", url: "https://gemini.google.com/" }] },
    { title: "صوت", icon: "audio-lines", tools: [{ name: "ElevenLabs", url: "https://elevenlabs.io/" }, { name: "Google AI Studio", url: "https://aistudio.google.com/" }, { name: "Lahajati", url: "https://lahajati.ai/" }, { name: "Minimax", url: "https://www.minimax.io/audio" }] },
    { title: "فيديو", icon: "video", tools: [{ name: "Runway", url: "https://runwayml.com/" }, { name: "Pika", url: "https://pika.art/" }, { name: "CapCut", url: "https://www.capcut.com/" }] },
    { title: "تعلم فعال", icon: "graduation-cap", tools: [{ name: "NotebookLM", url: "https://notebooklm.google.com/" }, { name: "ChatGPT", url: "https://chat.openai.com/" }, { name: "Perplexity", url: "https://www.perplexity.ai/" }] },
    { title: "بريزنتيشن", icon: "presentation", tools: [{ name: "Gamma", url: "https://gamma.app/" }, { name: "Tome", url: "https://tome.app/" }, { name: "Beautiful.ai", url: "https://www.beautiful.ai/" }] },
    { title: "وكلاء الذكاء الاصطناعي", icon: "bot", tools: [{ name: "Genspark", url: "https://www.genspark.com/" }, { name: "Skywork", url: "https://skywork.ai/" }, { name: "Manus", url: "https://manus.ai/" }, { name: "z.ai", url: "https://chat.z.ai/" }] }
];

const ToolCard: React.FC<{ category: ToolCategory }> = ({ category }) => {
    return (
        <div className="content-card p-6 rounded-lg shadow-md">
            <h3 className="subsection-title flex items-center gap-4 text-xl sm:text-2xl font-bold">
                <Icon name={category.icon} className="w-8 h-8" />
                <span>{category.title}</span>
            </h3>
            <ul className="list-disc list-inside space-y-2 pt-4">
                {category.tools.map((tool, index) => (
                    <li key={index} className="hover:text-[--accent-green]">
                        <a href={tool.url} target="_blank" rel="noopener noreferrer">{tool.name}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const ToolsTab: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {toolsData.map((category, index) => (
                <ToolCard key={index} category={category} />
            ))}
        </div>
    );
};

export default ToolsTab;
