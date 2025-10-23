export type Tab = 'home' | 'lectures' | 'tasks' | 'bonus' | 'share';

export interface Lecture {
  title: string;
  url: string;
}

export interface WeekData {
  title: string;
  lectures: Lecture[] | null;
  guides: Lecture[] | null;
}

export interface TaskData {
    title: string;
    tasks: string[];
    isFinal?: boolean;
}

export interface ToolLink {
    name: string;
    url: string;
}

export interface ToolCategory {
    title: string;
    icon: string;
    tools: ToolLink[];
}