
import React from 'react';
import { Milestone, Skill } from './types';
import { 
  BookOpen, 
  BrainCircuit, 
  Code2, 
  Database, 
  Layers, 
  Rocket, 
  Cpu, 
  Network 
} from 'lucide-react';

export const ROADMAP_DATA: Milestone[] = [
  {
    id: 'm1',
    semester: 1,
    title: 'Foundations of Computer Science',
    description: 'Master the core algorithms and data structures that drive efficient computation.',
    topics: ['Data Structures', 'C++/Python Basics', 'Discrete Mathematics', 'OS Concepts'],
    category: 'core',
    difficulty: 'Beginner'
  },
  {
    id: 'm2',
    semester: 1,
    title: 'Math for ML I',
    description: 'Linear Algebra and Calculus basics required for understanding model optimizations.',
    topics: ['Matrix Decomposition', 'Vector Spaces', 'Partial Derivatives', 'Chain Rule'],
    category: 'ml',
    difficulty: 'Beginner'
  },
  {
    id: 'm3',
    semester: 2,
    title: 'Statistical Learning',
    description: 'The backbone of machine learning. Understand probability distributions and hypothesis testing.',
    topics: ['Bayesian Stats', 'Probability Theory', 'Regression Analysis', 'Hypothesis Testing'],
    category: 'ml',
    difficulty: 'Intermediate'
  },
  {
    id: 'm4',
    semester: 2,
    title: 'Database Management & Big Data',
    description: 'Handling large scale data is crucial for modern ML workflows.',
    topics: ['SQL / NoSQL', 'MongoDB', 'Data Warehousing', 'ETL Pipelines'],
    category: 'core',
    difficulty: 'Intermediate'
  },
  {
    id: 'm5',
    semester: 3,
    title: 'Deep Learning & Neural Networks',
    description: 'Dive into multi-layer architectures, backpropagation, and optimization techniques.',
    topics: ['CNNs', 'RNNs', 'LSTMs', 'Transformers', 'PyTorch/TensorFlow'],
    category: 'ml',
    difficulty: 'Advanced'
  },
  {
    id: 'm6',
    semester: 3,
    title: 'Capstone Project: AI Agent',
    description: 'Build a fully functional AI agent capable of task automation.',
    topics: ['FastAPI', 'LangChain', 'Docker', 'Vector Databases'],
    category: 'project',
    difficulty: 'Advanced'
  },
  {
    id: 'm7',
    semester: 4,
    title: 'Advanced GenAI & LLMs',
    description: 'Master the tech of 2026: Prompt engineering, Fine-tuning, and RAG.',
    topics: ['LLAMA 3/4', 'LoRA/QLoRA', 'RLHF', 'Agentic Workflows'],
    category: 'ml',
    difficulty: 'Advanced'
  },
  {
    id: 'm8',
    semester: 4,
    title: 'Industry Placement & Ethics',
    description: 'Transition to the workforce with a focus on responsible AI development.',
    topics: ['AI Ethics', 'Model Monitoring', 'Interview Prep', 'Professional Portfolio'],
    category: 'soft-skills',
    difficulty: 'Intermediate'
  }
];

export const INITIAL_SKILLS: Skill[] = [
  { name: 'Python', level: 85, category: 'Language' },
  { name: 'PyTorch', level: 70, category: 'Framework' },
  { name: 'SQL', level: 75, category: 'Data' },
  { name: 'Statistics', level: 65, category: 'Theory' },
  { name: 'Linear Algebra', level: 80, category: 'Theory' },
  { name: 'GenAI', level: 50, category: 'Advanced' },
];

export const CATEGORY_ICONS = {
  core: <BookOpen className="w-5 h-5" />,
  ml: <BrainCircuit className="w-5 h-5" />,
  'soft-skills': <Rocket className="w-5 h-5" />,
  project: <Code2 className="w-5 h-5" />,
};
