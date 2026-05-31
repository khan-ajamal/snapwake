import { ScrollView, View } from 'react-native';
import { Pressable } from '@/components/pressable';
import { Segmented } from '@/components/segmented';
import { SkyBackground } from '@/components/sky-background';
import { AppText, Display, Eyebrow } from '@/components/text';
import { colors, type AccentName } from '@/theme/colors';
import { setAccent, setTimeOfDay, useThemeState } from '@/theme/theme-store';
import type { TimeOfDay } from '@/theme/sky';

const SKY_OPTIONS: { value: TimeOfDay; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'night', label: 'Night' },
  { value: 'day', label: 'Day' },
];
const ACCENTS = Object.keys(colors.accents) as AccentName[];

// NOTE: placeholder Settings — exercises the theme store so the foundation
// checkpoint can show live sky/accent switching. The real Settings screen
// (identity card, roast, full rows) lands in its own slice.
export default function SettingsScreen() {
  const { timeOfDay, accent } = useThemeState();

  return (
    <SkyBackground>
      <ScrollView contentContainerStyle={{ paddingTop: 80, paddingHorizontal: 18, paddingBottom: 120, gap: 24 }}>
        <View>
          <Eyebrow>Make it yours</Eyebrow>
          <Display size={38} style={{ marginTop: 2 }}>
            Settings
          </Display>
        </View>

        <View style={{ gap: 12 }}>
          <AppText weight="semibold">Sky</AppText>
          <Segmented options={SKY_OPTIONS} value={timeOfDay} onChange={setTimeOfDay} />
        </View>

        <View style={{ gap: 12 }}>
          <AppText weight="semibold">Accent</AppText>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {ACCENTS.map((name) => (
              <Pressable key={name} onPress={() => setAccent(name)} scale={0.85}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 999,
                    backgroundColor: colors.accents[name].swatch,
                    borderWidth: 2.5,
                    borderColor: accent === name ? '#fff' : 'transparent',
                  }}
                />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SkyBackground>
  );
}
