import { ProjectsList } from '@/components/ProjectsList';
import { projects } from '@/data/projects';
import { ScrollView, StyleSheet } from 'react-native';

export default function ProjectsScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <ProjectsList projects={projects} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    paddingBottom: 24,
  },
});
