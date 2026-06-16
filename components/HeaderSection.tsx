import { profile } from "@/data/profile";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import {
  Easing,
  Image,
  Animated as RNAnimated,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";

const GRADIENT_SETS: readonly (readonly [string, string])[] = [
  ["#0f0c29", "#302b63"],
  ["#1a1a2e", "#16213e"],
  ["#0f3460", "#533483"],
];

const GRADIENT_CYCLE_MS = 3000;
const RING_SPIN_MS = 4000;
const TYPEWRITER_SPEED_MS = 60;

/** Crossfades through GRADIENT_SETS in an endless loop, ~3s per transition. */
function AnimatedGradientBackground() {
  const [colorIndex, setColorIndex] = useState(0);
  const fade = useRef(new RNAnimated.Value(0)).current;
  const nextIndex = (colorIndex + 1) % GRADIENT_SETS.length;

  useEffect(() => {
    fade.setValue(0);
    const animation = RNAnimated.timing(fade, {
      toValue: 1,
      duration: GRADIENT_CYCLE_MS,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    });
    animation.start(({ finished }) => {
      if (finished) {
        setColorIndex((prev) => (prev + 1) % GRADIENT_SETS.length);
      }
    });
    return () => animation.stop();
  }, [colorIndex, fade]);

  return (
    <View style={StyleSheet.absoluteFillObject}>
      <LinearGradient
        colors={GRADIENT_SETS[colorIndex]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <RNAnimated.View
        style={[StyleSheet.absoluteFillObject, { opacity: fade }]}
      >
        <LinearGradient
          colors={GRADIENT_SETS[nextIndex]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
      </RNAnimated.View>
    </View>
  );
}

function useTypewriter(text: string, speedMs: number) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    setLength(0);
    const interval = setInterval(() => {
      setLength((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(interval);
  }, [text, speedMs]);

  return { displayed: text.slice(0, length), isDone: length >= text.length };
}

function TypewriterTagline({ text }: { text: string }) {
  const { displayed, isDone } = useTypewriter(text, TYPEWRITER_SPEED_MS);
  const cursorOpacity = useRef(new RNAnimated.Value(1)).current;

  useEffect(() => {
    if (isDone) return;
    const blink = RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.timing(cursorOpacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        RNAnimated.timing(cursorOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    );
    blink.start();
    return () => blink.stop();
  }, [isDone, cursorOpacity]);

  return (
    <Text style={styles.tagline}>
      {displayed}
      {!isDone && (
        <RNAnimated.Text style={{ opacity: cursorOpacity }}>|</RNAnimated.Text>
      )}
    </Text>
  );
}

export function HeaderSection() {
  const pulse = useSharedValue(0);
  const spin = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 1400 }), -1, false);
  }, [pulse]);

  useEffect(() => {
    const loop = RNAnimated.loop(
      RNAnimated.timing(spin, {
        toValue: 1,
        duration: RING_SPIN_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [spin]);

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 1.6 }],
    opacity: 0.5 * (1 - pulse.value),
  }));

  const spinStyle = {
    transform: [
      {
        rotate: spin.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", "360deg"],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <AnimatedGradientBackground />

      <View style={styles.avatarWrap}>
        <RNAnimated.View style={[styles.spinRing, spinStyle]}>
          <LinearGradient
            colors={[
              "transparent",
              "rgba(56, 189, 248, 0.9)",
              "rgba(99, 102, 241, 0.9)",
              "transparent",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
        </RNAnimated.View>

        <Animated.View
          entering={ZoomIn.delay(120).duration(600).springify().damping(12)}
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
        </Animated.View>
      </View>

      <Animated.Text
        entering={FadeInDown.delay(240).duration(600)}
        style={styles.name}
      >
        {profile.name}
      </Animated.Text>

      <TypewriterTagline text={profile.tagline} />

      <Animated.View
        entering={FadeInDown.delay(400).duration(600)}
        style={styles.availability}
      >
        <View style={styles.dotWrap}>
          <Animated.View style={[styles.dotRing, ringStyle]} />
          <View style={styles.dotCore} />
        </View>
        <Text style={styles.availabilityText}>{profile.availability}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: 36,
    paddingBottom: 40,
    paddingHorizontal: 24,
    overflow: "hidden",
  },
  avatarWrap: {
    width: 132,
    height: 132,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  spinRing: {
    position: "absolute",
    width: 132,
    height: 132,
    borderRadius: 66,
    overflow: "hidden",
  },
  avatarRing: {
    width: 108,
    height: 108,
    borderRadius: 54,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#38BDF8",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  avatarInner: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#0B1220",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  name: {
    color: "#F8FAFC",
    fontSize: 25,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  tagline: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    marginTop: 6,
    minHeight: 18,
  },
  availability: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "rgba(56, 189, 248, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.25)",
  },
  dotWrap: {
    width: 10,
    height: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  dotRing: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#22C55E",
  },
  dotCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#22C55E",
  },
  availabilityText: {
    color: "#E2E8F0",
    fontSize: 12.5,
    fontWeight: "600",
  },
});
