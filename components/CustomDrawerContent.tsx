import { AnimatedPressable } from "@/components/AnimatedPressable";
import { profile } from "@/data/profile";
import { Feather } from "@expo/vector-icons";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Linking, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type FeatherName = keyof typeof Feather.glyphMap;

const NAV_ITEMS: { name: string; label: string; icon: FeatherName }[] = [
  { name: "index", label: "Home", icon: "home" },
  { name: "skills", label: "Skills", icon: "award" },
  { name: "projects", label: "Projects", icon: "grid" },
  { name: "contact", label: "Contact", icon: "mail" },
];

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const activeRoute = props.state.routeNames[props.state.index];

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scroll}>
        <LinearGradient
          colors={["#13203B", "#0B1220"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <LinearGradient
            colors={["#38BDF8", "#0EA5E9", "#6366F1"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarRing}
          >
            <View style={styles.avatarInner}>
              <Image
                source={require("../assets/images/profilephoto.jpg")}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>
          </LinearGradient>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.tagline}>{profile.tagline}</Text>
          <View style={styles.availability}>
            <View style={styles.dot} />
            <Text style={styles.availabilityText}>{profile.availability}</Text>
          </View>
        </LinearGradient>

        <View style={styles.nav}>
          {NAV_ITEMS.map((item) => {
            const active = item.name === activeRoute;
            return (
              <AnimatedPressable
                key={item.name}
                haptic={false}
                pressScale={0.97}
                style={[styles.navItem, active && styles.navItemActive]}
                onPress={() => props.navigation.navigate(item.name)}
              >
                <Feather
                  name={item.icon}
                  size={19}
                  color={active ? "#38BDF8" : "#94A3B8"}
                />
                <Text
                  style={[styles.navLabel, active && styles.navLabelActive]}
                >
                  {item.label}
                </Text>
                {active && <View style={styles.activeBar} />}
              </AnimatedPressable>
            );
          })}
        </View>
      </DrawerContentScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.socialRow}>
          {profile.socials.map((social) => (
            <AnimatedPressable
              key={social.id}
              haptic={false}
              pressScale={0.9}
              style={styles.socialButton}
              onPress={() => Linking.openURL(social.url).catch(() => {})}
            >
              <Feather name={social.icon} size={18} color="#CBD5E1" />
            </AnimatedPressable>
          ))}
        </View>
        <Text style={styles.copyright}>Built with React Native · Expo</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1220",
  },
  scroll: {
    paddingTop: 0,
  },
  header: {
    paddingTop: 28,
    paddingBottom: 24,
    paddingHorizontal: 22,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(148, 163, 184, 0.15)",
  },
  avatarRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#0B1220",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  name: {
    color: "#F8FAFC",
    fontSize: 17,
    fontWeight: "800",
  },
  tagline: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 3,
  },
  availability: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#22C55E",
    marginRight: 7,
  },
  availabilityText: {
    color: "#CBD5E1",
    fontSize: 11.5,
    fontWeight: "600",
  },
  nav: {
    paddingHorizontal: 14,
    paddingTop: 18,
    gap: 4,
  },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 12,
    gap: 14,
  },
  navItemActive: {
    backgroundColor: "rgba(56, 189, 248, 0.1)",
  },
  navLabel: {
    color: "#94A3B8",
    fontSize: 15,
    fontWeight: "600",
  },
  navLabelActive: {
    color: "#F8FAFC",
    fontWeight: "700",
  },
  activeBar: {
    position: "absolute",
    right: 12,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#38BDF8",
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(148, 163, 184, 0.15)",
  },
  socialRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  socialButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(148, 163, 184, 0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  copyright: {
    color: "#64748B",
    fontSize: 11,
    fontWeight: "500",
  },
});
