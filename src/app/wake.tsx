import { View } from 'react-native';
import { SkyBackground } from '@/components/sky-background';
import { Display } from '@/components/text';

// Placeholder — the wake-up loop (ring → camera → success) lands in later slices.
export default function WakeScreen() {
  return (
    <SkyBackground>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Display>Wake</Display>
      </View>
    </SkyBackground>
  );
}
