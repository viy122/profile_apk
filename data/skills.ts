import { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    accent: '#0EA5E9',
    skills: ['Python', 'PHP', 'JavaScript', 'SQL (MySQL)', 'Java'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    accent: '#8B5CF6',
    skills: ['React Native', 'Expo'],
  },
  {
    id: 'web',
    label: 'Web',
    accent: '#10B981',
    skills: ['Laravel', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'tools',
    label: 'Tools',
    accent: '#F59E0B',
    skills: ['Git', 'GitHub', 'VS Code', 'XAMPP', 'Android Studio'],
  },
];
