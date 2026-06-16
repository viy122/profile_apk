import { AnimatedPressable } from '@/components/AnimatedPressable';
import { ProjectBanner } from '@/components/ProjectBanner';
import { SheetModal } from '@/components/SheetModal';
import { Project } from '@/types';
import { StyleSheet, Text, View } from 'react-native';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  return (
    <SheetModal visible={project !== null} onClose={onClose}>
      {project && (
        <View>
          <View style={styles.bannerWrap}>
            <ProjectBanner project={project} height={120} />
          </View>

          <Text style={[styles.category, { color: project.accent }]}>{project.category}</Text>
          <Text style={styles.title}>{project.title}</Text>

          <Text style={styles.tagline}>{project.tagline}</Text>
          <Text style={styles.description}>{project.description}</Text>

          <Text style={styles.stackLabel}>Built with</Text>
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

          <AnimatedPressable
            style={[styles.closeButton, { backgroundColor: project.accent }]}
            onPress={onClose}>
            <Text style={styles.closeText}>Close</Text>
          </AnimatedPressable>
        </View>
      )}
    </SheetModal>
  );
}

const styles = StyleSheet.create({
  bannerWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  category: {
    fontSize: 11.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.4,
    marginBottom: 10,
  },
  tagline: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475569',
    marginBottom: 22,
  },
  stackLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 26,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  closeButton: {
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
