import { ProjectCard } from '@/components/ProjectCard';
import { ProjectDetailModal } from '@/components/ProjectDetailModal';
import { SectionHeading } from '@/components/SectionHeading';
import { Project } from '@/types';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

interface ProjectsListProps {
  projects: Project[];
}

export function ProjectsList({ projects }: ProjectsListProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <View style={styles.container}>
      <SectionHeading eyebrow="Portfolio" title="Featured Projects" accent="#16A34A" />

      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} onPress={setSelected} />
      ))}

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    backgroundColor: '#FFFFFF',
  },
});
