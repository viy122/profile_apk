import { SectionHeading } from '@/components/SectionHeading';
import { SkillCategory } from '@/types';
import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

interface SkillsMatrixProps {
  categories: SkillCategory[];
}

interface TerminalLine {
  text: string;
  color: string;
}

const TERMINAL_LINES: readonly TerminalLine[] = [
  { text: '> npm install --save-dev skills', color: '#FFFFFF' },
  { text: 'added 17 packages in 2.3s', color: '#888888' },
  { text: '✓ python', color: '#4ec9b0' },
  { text: '✓ php', color: '#4ec9b0' },
  { text: '✓ javascript', color: '#4ec9b0' },
  { text: '✓ react-native', color: '#4ec9b0' },
  { text: '✓ laravel', color: '#4ec9b0' },
  { text: '✓ mysql', color: '#4ec9b0' },
  { text: '✓ git', color: '#4ec9b0' },
  { text: '✓ ...and 10 more', color: '#4ec9b0' },
  { text: '🚀 All skills ready.', color: '#FFFFFF' },
];

const LINE_DELAY_MS = 600;
const CURSOR_BLINK_MS = 500;

/** Strips spaces/punctuation so a skill label reads like a valid import identifier. */
function toIdentifier(skill: string): string {
  return skill
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .join('');
}

function ImportLine({ category }: { category: SkillCategory }) {
  const identifiers = category.skills.map(toIdentifier);

  return (
    <Text style={styles.codeLine}>
      <Text style={styles.kw}>import</Text>
      <Text style={styles.punct}> {'{'} </Text>
      {identifiers.map((id, index) => (
        <Text key={id}>
          <Text style={styles.ident}>{id}</Text>
          {index < identifiers.length - 1 && <Text style={styles.comma}>, </Text>}
        </Text>
      ))}
      <Text style={styles.punct}> {'}'} </Text>
      <Text style={styles.kw}>from</Text>
      <Text style={styles.str}> &apos;@stack/{category.id}&apos;</Text>
      <Text style={styles.semi}>;</Text>
    </Text>
  );
}

function TerminalWindow({ categories }: SkillsMatrixProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const lineOpacities = useRef(TERMINAL_LINES.map(() => new Animated.Value(0))).current;
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cursorIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let index = 0;

    const revealNext = () => {
      if (index >= TERMINAL_LINES.length) return;
      Animated.timing(lineOpacities[index], {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
      setVisibleCount(index + 1);
      index += 1;
      if (index < TERMINAL_LINES.length) {
        revealTimerRef.current = setTimeout(revealNext, LINE_DELAY_MS);
      }
    };

    revealNext();

    return () => {
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    };
  }, [lineOpacities]);

  useEffect(() => {
    cursorIntervalRef.current = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, CURSOR_BLINK_MS);

    return () => {
      if (cursorIntervalRef.current) clearInterval(cursorIntervalRef.current);
    };
  }, []);

  const stillTyping = visibleCount < TERMINAL_LINES.length;

  return (
    <View style={styles.terminalCard}>
      <View style={styles.titleBar}>
        <View style={styles.dotsRow}>
          <View style={[styles.dot, { backgroundColor: '#ff5f57' }]} />
          <View style={[styles.dot, { backgroundColor: '#ffbd2e' }]} />
          <View style={[styles.dot, { backgroundColor: '#28ca41' }]} />
        </View>
        <Text style={styles.titleText} numberOfLines={1}>
          zsh — portfolio ~ skills
        </Text>
        <View style={styles.dotsSpacer} />
      </View>

      <View style={styles.terminalBody}>
        {TERMINAL_LINES.slice(0, visibleCount).map((line, index) => (
          <Animated.Text
            key={line.text}
            style={[styles.terminalLine, { color: line.color, opacity: lineOpacities[index] }]}>
            {line.text}
          </Animated.Text>
        ))}
        {stillTyping && <Text style={[styles.cursor, { opacity: cursorVisible ? 1 : 0 }]}>▌</Text>}
      </View>

      <View style={styles.divider} />

      <View style={styles.codeBody}>
        <Text style={styles.comment}>{'// 🛠 tech-stack.ts'}</Text>
        {categories.map((category) => (
          <ImportLine key={category.id} category={category} />
        ))}
      </View>
    </View>
  );
}

export function SkillsMatrix({ categories }: SkillsMatrixProps) {
  return (
    <View style={styles.container}>
      <SectionHeading eyebrow="Tech Stack" title="Skills & Tools" accent="#8B5CF6" />
      <TerminalWindow categories={categories} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 28,
    backgroundColor: '#F8FAFC',
  },
  terminalCard: {
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#2d2d2d',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 7,
    width: 56,
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
  },
  titleText: {
    flex: 1,
    textAlign: 'center',
    color: '#9d9d9d',
    fontSize: 12,
    fontFamily: 'monospace',
  },
  dotsSpacer: {
    width: 56,
  },
  terminalBody: {
    padding: 16,
  },
  terminalLine: {
    fontFamily: 'monospace',
    fontSize: 12.5,
    lineHeight: 20,
  },
  cursor: {
    fontFamily: 'monospace',
    fontSize: 12.5,
    lineHeight: 20,
    color: '#d4d4d4',
  },
  divider: {
    height: 1,
    backgroundColor: '#333333',
  },
  codeBody: {
    padding: 16,
  },
  comment: {
    fontFamily: 'monospace',
    fontSize: 12.5,
    lineHeight: 20,
    color: '#6a9955',
    marginBottom: 4,
  },
  codeLine: {
    fontFamily: 'monospace',
    fontSize: 12.5,
    lineHeight: 20,
  },
  kw: {
    color: '#c586c0',
  },
  punct: {
    color: '#ffd700',
  },
  ident: {
    color: '#9cdcfe',
  },
  comma: {
    color: '#d4d4d4',
  },
  str: {
    color: '#ce9178',
  },
  semi: {
    color: '#ffffff',
  },
});
