export enum WorkflowStep {
  Idle = 'IDLE',
  Downloading = 'DOWNLOADING',
  Rewriting = 'REWRITING',
  Thumbnails = 'THUMBNAILS',
  Voiceover = 'VOICEOVER',
  Packaging = 'PACKAGING',
  Done = 'DONE',
}

export interface WorkflowStatus {
  step: WorkflowStep;
  message: string;
  isLoading: boolean;
}

export interface Title {
  title: string;
  score: number;
  thumbnail_text: string;
}

export interface Thumbnail {
  prompt: string;
  url:string;
}

export interface ResultData {
  youtubeUrl: string;
  outputName: string;

  script: string;
  titles: Title[];
  thumbnails: Thumbnail[];
  voiceoverUrl: string;
  originalVideoUrl: string;
}

export interface GeneratedAssets {
  final_script: string;
  titles: Title[];
  thumbnails: string[]; // prompts
  voiceover_ssml: string;
}

// --- NEW TYPES FOR AUTH & HISTORY ---

export interface User {
    id: string;
    email: string;
    role: 'user' | 'admin';
}

export interface HistoryItem {
    id: string;
    outputName: string;
    createdAt: string;
    status: 'Completed' | 'In Progress' | 'Failed';
}

export type View = 'GENERATOR' | 'HISTORY' | 'ADMIN';