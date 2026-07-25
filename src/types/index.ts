export interface ProjectItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  techStack: string[];
  status: 'Live' | 'Coming Soon';
  liveDemoUrl?: string;
  iconName: string;
  highlightColor: string;
}

export interface SkillCategory {
  category: 'Frontend' | 'Backend' | 'Database' | 'Programming' | 'AI' | 'Creative';
  icon: string;
  skills: string[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description?: string;
  active?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  username: string;
  iconName: string;
}
