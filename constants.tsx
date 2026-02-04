
import React from 'react';
import { Terminal, Code2, Globe, Shield, Cloud, Server } from 'lucide-react';
import { Skill, LearningItem, Project } from './types';

export const SKILLS: Skill[] = [
  { name: 'C Language', level: 90, icon: 'terminal' },
  { name: 'C++', level: 85, icon: 'code-2' },
  { name: 'HTML5', level: 95, icon: 'globe' },
];

export const LEARNING_JOURNEY: LearningItem[] = [
  { 
    name: 'Full Stack Web Development', 
    description: 'Mastering modern frameworks and database management.', 
    progress: 65,
    tags: ['React', 'Node.js', 'MongoDB']
  },
  { 
    name: 'AWS Cloud', 
    description: 'Infrastructure management and cloud architecture.', 
    progress: 40,
    tags: ['EC2', 'S3', 'Lambda']
  },
  { 
    name: 'Cyber Security', 
    description: 'Digital forensics and network security fundamentals.', 
    progress: 30,
    tags: ['Penetration Testing', 'Network Security']
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Upcoming Engineering Solution',
    description: 'A dedicated platform for bridging gap between communication and computing modules.',
    image: 'https://picsum.photos/seed/p1/600/400',
    githubUrl: '#',
    tags: ['C++', 'IoT']
  },
  {
    title: 'Web Interface Concept',
    description: 'Modern dashboard for academic management and tracking student progress.',
    image: 'https://picsum.photos/seed/p2/600/400',
    githubUrl: '#',
    tags: ['HTML', 'JavaScript']
  },
  {
    title: 'Secure Comms Protocol',
    description: 'Developing a low-level communication protocol for secure data transmission.',
    image: 'https://picsum.photos/seed/p3/600/400',
    githubUrl: '#',
    tags: ['C', 'Cyber Security']
  },
];
