import { View } from 'react-native';
import { SkyBackground } from '@/components/sky-background';
import { Display } from '@/components/text';

// Placeholder — the animated onboarding pager lands in its own slice.
export default function OnboardingScreen() {
  return (
    <SkyBackground>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Display>SnapWake</Display>
      </View>
    </SkyBackground>
  );
}
