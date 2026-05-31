// wheel.tsx — iOS-style scroll-wheel picker, ported from setalarm.jsx <Wheel>.
// ScrollView with snap-to-item; the selected row is larger and uses the text
// colour, neighbours dim. Edges fade into the card surface. No reanimated.

import { useEffect, useRef } from 'react';
import { ScrollView, Text, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUnistyles } from 'react-native-unistyles';
import { WHEEL_ITEM, wheelIndex } from '@/lib/set-alarm';
import { fontFamily } from '@/theme/typography';

export interface WheelProps<T extends string | number> {
  items: T[];
  value: T;
  onChange: (value: T) => void;
  width?: number;
  fmt?: (value: T) => string;
  testID?: string;
}

export function Wheel<T extends string | number>({
  items,
  value,
  onChange,
  width = 70,
  fmt = (v) => String(v),
  testID,
}: WheelProps<T>) {
  const { theme } = useUnistyles();
  const ref = useRef<ScrollView>(null);

  useEffect(() => {
    const i = items.indexOf(value);
    if (i >= 0) ref.current?.scrollTo({ y: i * WHEEL_ITEM, animated: false });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- initial position only

  const settle = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = wheelIndex(e.nativeEvent.contentOffset.y, WHEEL_ITEM, items.length);
    const next = items[i];
    if (next !== value) onChange(next);
  };

  return (
    <View style={{ height: WHEEL_ITEM * 3, width }}>
      <ScrollView
        testID={testID}
        ref={ref}
        showsVerticalScrollIndicator={false}
        snapToInterval={WHEEL_ITEM}
        decelerationRate="fast"
        onMomentumScrollEnd={settle}
        onScrollEndDrag={settle}
        contentContainerStyle={{ paddingVertical: WHEEL_ITEM }}
      >
        {items.map((it) => {
          const active = it === value;
          return (
            <View key={String(it)} style={{ height: WHEEL_ITEM, alignItems: 'center', justifyContent: 'center' }}>
              <Text
                style={{
                  fontFamily: fontFamily.displayClock,
                  fontSize: active ? 34 : 26,
                  fontVariant: ['tabular-nums'],
                  color: active ? theme.text : theme.dim,
                  opacity: active ? 1 : 0.52,
                }}
              >
                {fmt(it)}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: WHEEL_ITEM,
          left: 0,
          right: 0,
          height: WHEEL_ITEM,
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: theme.hairline,
        }}
      />
      <LinearGradient
        pointerEvents="none"
        colors={[theme.surface, 'transparent']}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: WHEEL_ITEM }}
      />
      <LinearGradient
        pointerEvents="none"
        colors={['transparent', theme.surface]}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: WHEEL_ITEM }}
      />
    </View>
  );
}
