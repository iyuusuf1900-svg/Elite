
export type ToolType = 'TASKS' | 'WORKOUT' | 'CHAT' | 'GITHUB' | 'VISION' | 'FIREMAX';

export interface Task {
  id: string;
  title: string;
  category: 'Web' | 'Work' | 'Urgent' | 'Elite' | 'Health';
  completed: boolean;
  createdAt: number;
}

export interface WorkoutLog {
  date: string;
  volume: number;
  exercises: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  urls?: { title: string; uri: string }[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}
