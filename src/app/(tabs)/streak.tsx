import { View } from 'react-native';
import { SkyBackground } from '@/components/sky-background';
import { Display, Eyebrow } from '@/components/text';

export default function StreakScreen() {
  return (
    <SkyBackground>
      <View style={{ flex: 1, paddingTop: 80, paddingHorizontal: 18 }}>
        <Eyebrow>You vs. the bed</Eyebrow>
        <Display size={38} style={{ marginTop: 2 }}>
          Streak
        </Display>
      </View>
    </SkyBackground>
  );
}
