
export interface Milestone {
  id: string;
  title: string;
  semester: number;
  description: string;
  topics: string[];
  category: 'core' | 'ml' | 'soft-skills' | 'project';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
