
export interface Skill {
  name: string;
  icon: string;
  level: number;
}

export interface LearningItem {
  name: string;
  description: string;
  progress: number;
  tags: string[];
}

export interface Project {
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  demoUrl?: string;
  tags: string[];
}
