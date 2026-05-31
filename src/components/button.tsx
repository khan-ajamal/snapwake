// button.tsx — the prototype's .btn (coral gradient + glass variants).
// Coral: a 170deg accent gradient with a glow shadow. Glass: themed surface.

import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUnistyles } from 'react-native-unistyles';
import { colors } from '../theme/colors';
import { Pressable } from './pressable';
import { AppText } from './text';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'coral' | 'glass';
  icon?: ReactNode;
  height?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({ label, onPress, variant = 'coral', icon, height = 56, disabled, style }: ButtonProps) {
  const { theme } = useUnistyles();
  const isCoral = variant === 'coral';
  const textColor = isCoral ? colors.brand.onAccent : theme.text;

  const inner = (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, height, paddingHorizontal: 20 }}>
      {icon}
      <AppText weight="semibold" size={17} color={textColor}>
        {label}
      </AppText>
    </View>
  );

  return (
    <Pressable onPress={onPress} disabled={disabled} scale={0.955} style={style}>
      {isCoral ? (
        <LinearGradient
          colors={[theme.accentBright, theme.accentDeep]}
          start={{ x: 0.4, y: 0 }}
          end={{ x: 0.6, y: 1 }}
          style={{
            borderRadius: 999,
            boxShadow: `0 8px 26px -8px ${theme.glow}, inset 0 1px 0 rgba(255,255,255,0.3)`,
          }}
        >
          {inner}
        </LinearGradient>
      ) : (
        <View
          style={{
            borderRadius: 999,
            backgroundColor: theme.surface,
            borderWidth: 0.5,
            borderColor: theme.hairline,
          }}
        >
          {inner}
        </View>
      )}
    </Pressable>
  );
}
