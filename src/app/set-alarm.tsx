import { View } from 'react-native';
import { Display } from '@/components/text';

// Placeholder — the create/edit alarm sheet lands in its own slice.
export default function SetAlarmScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Display>New alarm</Display>
    </View>
  );
}
