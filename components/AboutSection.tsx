import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/SectionHeading';
import { useEffect, useRef, useState } from 'react';
import { Animated as RNAnimated, Easing, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const COUNT_UP_MS = 1500;
const NUMERIC_PREFIX = /^(\d+)(.*)$/;

interface CountUpStatProps {
  value: string;
  label: string;
}

/** Animates the leading integer in `value` from 0 to its target; any trailing suffix (e.g. "rd yr", "+") stays static. */
function CountUpStat({ value, label }: CountUpStatProps) {
  const match = value.match(NUMERIC_PREFIX);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(0);
  const animatedValue = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    if (target === null) return;
    const listenerId = animatedValue.addListener(({ value: v }) => setDisplay(Math.round(v)));
    RNAnimated.timing(animatedValue, {
      toValue: target,
      duration: COUNT_UP_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
    return () => animatedValue.removeListener(listenerId);
  }, [target, animatedValue]);

  const text = target === null ? value : `${display}${suffix}`;

  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{text}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export function AboutSection() {
  return (
    <View style={styles.container}>
      <SectionHeading eyebrow="Introduction" title="About Me" />

      <Animated.Text entering={FadeInDown.delay(80).duration(500)} style={styles.bio}>
        {profile.bio}
      </Animated.Text>

      <View style={styles.statsRow}>
        {profile.stats.map((stat, index) => (
          <Animated.View
            key={stat.id}
            entering={FadeInDown.delay(160 + index * 90).duration(500)}
            style={styles.statCardWrap}>
            <CountUpStat value={stat.value} label={stat.label} />
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    backgroundColor: '#FFFFFF',
  },
  bio: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#475569',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 22,
  },
  statCardWrap: {
    flex: 1,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0EA5E9',
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 11.5,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
});
