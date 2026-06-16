import { Project } from '@/types';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

interface ProjectBannerProps {
  project: Project;
  height: number;
}

export function ProjectBanner({ project, height }: ProjectBannerProps) {
  if (project.image) {
    return <Image source={project.image} style={{ width: '100%', height }} contentFit="cover" />;
  }

  return (
    <LinearGradient
      colors={project.accentGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.gradient, { height }]}>
      <Text style={styles.monogram}>{project.initials}</Text>
      <View style={styles.glow} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  monogram: {
    color: 'rgba(255, 255, 255, 0.95)',
    fontSize: 44,
    fontWeight: '800',
    letterSpacing: 2,
  },
  glow: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
});
