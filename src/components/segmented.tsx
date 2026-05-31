// segmented.tsx — iOS-style segmented control, ported from shared.jsx
// <Segmented>. Active segment lifts onto a themed surface; the rest stay dim.
// Themed via Unistyles StyleSheet.create (no useUnistyles).

import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { AppText } from './text';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}

const styles = StyleSheet.create((theme) => ({
  track: { flexDirection: 'row', gap: 3, padding: 3, borderRadius: 999, backgroundColor: 'rgba(120,120,140,0.18)' },
  segment: (active: boolean) => ({
    flex: 1,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center' as const,
    backgroundColor: active ? theme.surface : 'transparent',
    boxShadow: active ? '0 2px 8px rgba(0,0,0,0.12)' : undefined,
  }),
}));

export function Segmented<T extends string>({ options, value, onChange, style }: SegmentedProps<T>) {
  return (
    <View style={[styles.track, style]}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={styles.segment(active)}
          >
            <AppText weight="semibold" size={14} tone={active ? 'text' : 'dim'}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
