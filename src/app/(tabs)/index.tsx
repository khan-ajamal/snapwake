import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUnistyles } from 'react-native-unistyles';
import { Card } from '@/components/card';
import { DayDots } from '@/components/day-dots';
import { Icon } from '@/components/icon';
import { Pressable } from '@/components/pressable';
import { RadialGlow } from '@/components/radial-glow';
import { SkyBackground } from '@/components/sky-background';
import { Switch } from '@/components/switch';
import { AppText, ClockNum, Display, Eyebrow, Mono } from '@/components/text';
import { fmtCountdown, nextAlarm, timeToNext } from '@/lib/alarm';
import { formatRingsIn, greeting } from '@/lib/home';
import { actions, useAlarms } from '@/state/alarms';
import { colors } from '@/theme/colors';

export default function AlarmsScreen() {
  const router = useRouter();
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const alarms = useAlarms();

  // Recompute the countdown every second from a `now` state to keep render pure.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const next = nextAlarm(alarms, now);
  const cd = next ? fmtCountdown(timeToNext(next, now)) : null;

  return (
    <SkyBackground>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={{ paddingTop: Math.max(insets.top + 22, 48), paddingHorizontal: 18, paddingBottom: 150 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 18 }}>
          <View>
            <Eyebrow>{greeting(now)}</Eyebrow>
            <Display size={38} style={{ marginTop: 2, lineHeight: 38 }}>
              Alarms
            </Display>
          </View>
          <Pressable onPress={() => router.push('/set-alarm')} scale={0.88}>
            <View
              style={{
                width: 46,
                height: 46,
                borderRadius: 999,
                backgroundColor: theme.accent,
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 8px 22px -8px ${theme.glow}`,
              }}
            >
              <Icon name="plus" size={26} sw={2.2} color={colors.brand.onAccent} />
            </View>
          </Pressable>
        </View>

        {next && cd ? (
          <Card style={{ padding: 22, marginBottom: 22, overflow: 'hidden' }}>
            <RadialGlow
              size={160}
              stops={[{ offset: 0, color: theme.glow }]}
              style={{ position: 'absolute', top: -40, right: -30, opacity: 0.7 }}
            />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name="bell" size={16} sw={2} color={theme.accent} />
              <Eyebrow color={theme.accent}>Next · {next.label}</Eyebrow>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 10 }}>
              <ClockNum size={58} style={{ lineHeight: 58 }}>
                {next.h}:{String(next.m).padStart(2, '0')}
              </ClockNum>
              <Mono size={16}>{next.meridiem}</Mono>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
              <AppText size={14} color={theme.dim}>
                rings in{' '}
                <AppText size={14} weight="bold" color={theme.text}>
                  {formatRingsIn(cd)}
                </AppText>
              </AppText>
              <Pressable onPress={() => router.push('/wake')} scale={0.92}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    height: 40,
                    paddingHorizontal: 16,
                    borderRadius: 999,
                    backgroundColor: theme.accent,
                  }}
                >
                  <Icon name="zap" size={16} sw={2} color={colors.brand.onAccent} />
                  <AppText size={14.5} weight="semibold" color={colors.brand.onAccent}>
                    Preview
                  </AppText>
                </View>
              </Pressable>
            </View>
          </Card>
        ) : (
          <Card style={{ padding: 24, marginBottom: 22, alignItems: 'center' }}>
            <Display size={20}>No alarms set</Display>
            <AppText size={14} color={theme.dim} style={{ marginTop: 4 }}>
              Living dangerously, I see.
            </AppText>
          </Card>
        )}

        <View style={{ gap: 12 }}>
          {alarms.map((a) => (
            <Pressable
              key={a.id}
              onPress={() => router.push({ pathname: '/set-alarm', params: { id: String(a.id) } })}
              scale={0.985}
            >
              <Card
                style={{
                  padding: 16,
                  paddingHorizontal: 18,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  opacity: a.on ? 1 : 0.5,
                }}
              >
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 5 }}>
                    <ClockNum size={34}>
                      {a.h}:{String(a.m).padStart(2, '0')}
                    </ClockNum>
                    <Mono size={13}>{a.meridiem}</Mono>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
                    <AppText size={14} color={theme.dim}>
                      {a.label}
                    </AppText>
                    <DayDots days={a.days} />
                  </View>
                </View>
                <Switch value={a.on} onValueChange={() => actions.toggle(a.id)} color={theme.accent} />
              </Card>
            </Pressable>
          ))}
        </View>

        <Mono size={12.5} color={theme.faint} style={{ textAlign: 'center', marginTop: 26 }}>
          SNAPWAKE · proof-of-wake since 2026
        </Mono>
      </ScrollView>
    </SkyBackground>
  );
}
