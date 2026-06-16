import { SkillsMatrix } from '@/components/SkillsMatrix';
import { skillCategories } from '@/data/skills';
import { ScrollView, StyleSheet } from 'react-native';

export default function SkillsScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <SkillsMatrix categories={skillCategories} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flexGrow: 1,
    paddingBottom: 24,
  },
});
