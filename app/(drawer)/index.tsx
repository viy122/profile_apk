import { AboutSection } from '@/components/AboutSection';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { HeaderSection } from '@/components/HeaderSection';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <HeaderSection />
      <AboutSection />

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.ctaWrap}>
        <AnimatedPressable style={styles.ctaShadow} onPress={() => router.navigate('/projects')}>
          <LinearGradient
            colors={['#0EA5E9', '#6366F1']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cta}>
            <Feather name="grid" size={18} color="#FFFFFF" />
            <Text style={styles.ctaText}>Explore my projects</Text>
            <Feather name="arrow-right" size={18} color="#FFFFFF" />
          </LinearGradient>
        </AnimatedPressable>
      </Animated.View>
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
    paddingBottom: 32,
  },
  ctaWrap: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  ctaShadow: {
    borderRadius: 18,
    shadowColor: '#6366F1',
    shadowOpacity: 0.3,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 18,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
  },
});
