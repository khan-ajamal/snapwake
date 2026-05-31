// segmented.tsx — iOS-style segmented control, ported from shared.jsx
// <Segmented>. Active segment lifts onto a themed surface; the rest stay dim.

import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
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

export function Segmented<T extends string>({ options, value, onChange, style }: SegmentedProps<T>) {
  const { theme } = useUnistyles();
  return (
    <View
      style={[
        { flexDirection: 'row', gap: 3, padding: 3, borderRadius: 999, backgroundColor: 'rgba(120,120,140,0.18)' },
        style,
      ]}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={{
              flex: 1,
              borderRadius: 999,
              paddingVertical: 8,
              paddingHorizontal: 4,
              alignItems: 'center',
              backgroundColor: active ? theme.surface : 'transparent',
              boxShadow: active ? '0 2px 8px rgba(0,0,0,0.12)' : undefined,
            }}
          >
            <AppText weight="semibold" size={14} color={active ? theme.text : theme.dim}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
