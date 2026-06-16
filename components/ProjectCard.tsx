import { AnimatedPressable } from '@/components/AnimatedPressable';
import { ProjectBanner } from '@/components/ProjectBanner';
import { Project } from '@/types';
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface ProjectCardProps {
  project: Project;
  index: number;
  onPress: (project: Project) => void;
}

export function ProjectCard({ project, index, onPress }: ProjectCardProps) {
  return (
    <Animated.View entering={FadeInDown.delay(index * 90).duration(500)}>
      <AnimatedPressable style={styles.card} pressScale={0.97} onPress={() => onPress(project)}>
        <View style={styles.inner}>
          <ProjectBanner project={project} height={140} />
          <View style={styles.body}>
            <Text style={[styles.category, { color: project.accent }]}>{project.category}</Text>
            <Text style={styles.title}>{project.title}</Text>
            <Text style={styles.tagline}>{project.tagline}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {project.description}
            </Text>

            <View style={styles.chipRow}>
              {project.stack.map((tech) => (
                <View
                  key={tech}
                  style={[
                    styles.chip,
                    { backgroundColor: project.accent + '14', borderColor: project.accent + '33' },
                  ]}>
                  <Text style={[styles.chipText, { color: project.accent }]}>{tech}</Text>
                </View>
              ))}
            </View>

            <View style={styles.footerRow}>
              <Text style={[styles.viewMore, { color: project.accent }]}>View details</Text>
              <Feather name="arrow-up-right" size={15} color={project.accent} />
            </View>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 18,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  inner: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EEF2F7',
  },
  body: {
    padding: 18,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 3,
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  tagline: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#334155',
    marginTop: 6,
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    color: '#64748B',
    marginBottom: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewMore: {
    fontSize: 13,
    fontWeight: '700',
  },
});
