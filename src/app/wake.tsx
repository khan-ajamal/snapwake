import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { SkyBackground } from '@/components/sky-background';
import { Display } from '@/components/text';
import { RingScreen } from '@/components/wake/ring-screen';
import { nextAlarm } from '@/lib/alarm';
import { useAlarms } from '@/state/alarms';
import { useSettings } from '@/state/settings';
import { setForcedSky } from '@/theme/theme-store';

type Stage = 'ring' | 'camera' | 'success';

export default function WakeScreen() {
  const router = useRouter();
  const alarms = useAlarms();
  const { roast } = useSettings();
  const [now] = useState(() => new Date());
  const alarm = nextAlarm(alarms, now) ?? alarms[0];
  const [stage, setStage] = useState<Stage>('ring');

  useEffect(() => {
    setForcedSky('dawn');
    return () => setForcedSky(null);
  }, []);

  return (
    <SkyBackground>
      {stage === 'ring' && alarm ? <RingScreen alarm={alarm} roast={roast} onSnap={() => setStage('camera')} /> : null}

      {(stage === 'camera' || stage === 'success') && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }} onTouchEnd={() => router.back()}>
          <Display>{stage === 'camera' ? 'Camera' : 'Success'}</Display>
        </View>
      )}
    </SkyBackground>
  );
}
