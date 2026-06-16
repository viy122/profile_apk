import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
}

export function SectionHeading({ eyebrow, title, accent = '#0EA5E9' }: SectionHeadingProps) {
  return (
    <Animated.View entering={FadeInDown.duration(500)} style={styles.container}>
      <View style={styles.eyebrowRow}>
        <View style={[styles.bar, { backgroundColor: accent }]} />
        <Text style={[styles.eyebrow, { color: accent }]}>{eyebrow}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bar: {
    width: 22,
    height: 3,
    borderRadius: 2,
    marginRight: 8,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
});
