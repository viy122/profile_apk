import { AnimatedPressable } from '@/components/AnimatedPressable';
import { SheetModal } from '@/components/SheetModal';
import { profile } from '@/data/profile';
import { SocialLink } from '@/types';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, Linking, Platform, StyleSheet, Text, View } from 'react-native';

const ICON_COLORS: Record<string, string> = {
  email: '#0EA5E9',
  github: '#1E293B',
  linkedin: '#0A66C2',
};

export function ContactButton() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
    setOpen(true);
  };

  const handleLink = async (link: SocialLink) => {
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
    try {
      await Linking.openURL(link.url);
    } catch {
      Alert.alert(link.label, link.handle);
    }
  };

  return (
    <View style={styles.container}>
      <AnimatedPressable style={styles.buttonWrap} pressScale={0.96} onPress={handleOpen}>
        <LinearGradient
          colors={['#0EA5E9', '#6366F1']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}>
          <Feather name="mail" size={18} color="#FFFFFF" />
          <Text style={styles.buttonText}>Get in Touch</Text>
        </LinearGradient>
      </AnimatedPressable>

      <Text style={styles.footer}>Built with React Native · Expo · TypeScript</Text>

      <SheetModal visible={open} onClose={() => setOpen(false)}>
        <Text style={styles.sheetTitle}>Get in touch</Text>
        <Text style={styles.sheetSubtitle}>Let&apos;s build something together.</Text>
        <View style={styles.rows}>
          {profile.socials.map((link) => (
            <AnimatedPressable
              key={link.id}
              style={styles.row}
              pressScale={0.98}
              onPress={() => handleLink(link)}>
              <View
                style={[styles.rowIcon, { backgroundColor: (ICON_COLORS[link.id] ?? '#0EA5E9') + '18' }]}>
                <Feather name={link.icon} size={18} color={ICON_COLORS[link.id] ?? '#0EA5E9'} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>{link.label}</Text>
                <Text style={styles.rowHandle}>{link.handle}</Text>
              </View>
              <Feather name="chevron-right" size={20} color="#CBD5E1" />
            </AnimatedPressable>
          ))}
        </View>
      </SheetModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 36,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  buttonWrap: {
    width: '100%',
    borderRadius: 18,
    shadowColor: '#6366F1',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    marginTop: 18,
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.4,
  },
  sheetSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 20,
  },
  rows: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 12,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  rowHandle: {
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 1,
  },
});
