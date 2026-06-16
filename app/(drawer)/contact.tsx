import { ContactButton } from '@/components/ContactButton';
import { SectionHeading } from '@/components/SectionHeading';
import { profile } from '@/data/profile';
import { Feather } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

type FeatherName = keyof typeof Feather.glyphMap;

const INFO: { id: string; icon: FeatherName; label: string; value: string; tint: string }[] = [
  { id: 'location', icon: 'map-pin', label: 'Location', value: 'Philippines', tint: '#0EA5E9' },
  { id: 'open', icon: 'briefcase', label: 'Open to', value: 'Internships · Freelance', tint: '#16A34A' },
  { id: 'response', icon: 'clock', label: 'Response', value: 'Usually within a day', tint: '#8B5CF6' },
];

export default function ContactScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <View style={styles.intro}>
        <SectionHeading eyebrow="Contact" title="Let's connect" accent="#0EA5E9" />
        <Animated.Text entering={FadeInDown.delay(80).duration(500)} style={styles.paragraph}>
          Have a project in mind, an internship opportunity, or just want to say hi? Tap below and
          let&apos;s start a conversation.
        </Animated.Text>
        <Animated.View entering={FadeInDown.delay(160).duration(500)} style={styles.availability}>
          <View style={styles.dot} />
          <Text style={styles.availabilityText}>{profile.availability}</Text>
        </Animated.View>
      </View>

      <View style={styles.infoSection}>
        {INFO.map((item, index) => (
          <Animated.View
            key={item.id}
            entering={FadeInDown.delay(220 + index * 80).duration(500)}
            style={styles.infoRow}>
            <View style={[styles.infoIcon, { backgroundColor: item.tint + '18' }]}>
              <Feather name={item.icon} size={17} color={item.tint} />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value}</Text>
            </View>
          </Animated.View>
        ))}
      </View>

      <ContactButton />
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
  },
  intro: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 8,
  },
  paragraph: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#475569',
  },
  availability: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 18,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: 'rgba(34, 197, 94, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.25)',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
    marginRight: 8,
  },
  availabilityText: {
    color: '#15803D',
    fontSize: 12.5,
    fontWeight: '600',
  },
  infoSection: {
    paddingHorizontal: 24,
    paddingTop: 20,
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 14,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
});
