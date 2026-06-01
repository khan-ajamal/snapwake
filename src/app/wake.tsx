import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { SkyBackground } from "@/components/sky-background";
import { RingScreen } from "@/components/wake/ring-screen";
import { SuccessScreen } from "@/components/wake/success-screen";
import { nextAlarm } from "@/lib/alarm";
import { randomItem } from "@/data/items";
import { useAlarms } from "@/state/alarms";
import { useSettings } from "@/state/settings";
import { incrementStreak, useStreak } from "@/state/streak";
import { setForcedSky, setWoke } from "@/theme/theme-store";

// Camera is deferred; the wake loop runs Ring -> Success for now.
type Stage = "ring" | "success";

export default function WakeScreen() {
  const router = useRouter();
  const alarms = useAlarms();
  const { roast } = useSettings();
  const streak = useStreak();
  const [now] = useState(() => new Date());
  const alarm = nextAlarm(alarms, now) ?? alarms[0];
  const [item] = useState(() => randomItem());
  const [proofSecs] = useState(() => 9 + Math.floor(Math.random() * 8));
  const [successStreak, setSuccessStreak] = useState<number | null>(null);
  const [stage, setStage] = useState<Stage>("ring");

  // The whole wake-up loop lives in the soft dawn sky.
  useEffect(() => {
    setForcedSky("dawn");
    return () => setForcedSky(null);
  }, []);

  const handleDone = () => {
    incrementStreak();
    setWoke(true);
    setForcedSky(null);
    router.back();
  };

  const handleSnap = () => {
    setSuccessStreak(streak + 1);
    setStage("success");
  };

  return (
    <SkyBackground>
      {stage === "ring" && alarm ? (
        <RingScreen alarm={alarm} roast={roast} onSnap={handleSnap} />
      ) : null}
      {stage === "success" ? (
        <SuccessScreen
          item={item}
          streak={successStreak ?? streak + 1}
          proofSecs={proofSecs}
          roast={roast}
          onDone={handleDone}
        />
      ) : null}
    </SkyBackground>
  );
}
