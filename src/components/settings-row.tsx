// settings-row.tsx — the iOS-style grouped list rows for Settings (SRow/Group
// from settings.jsx). Themed via StyleSheet.create (no useUnistyles).

import type { SymbolViewProps } from "expo-symbols";
import type { ReactNode } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { Card } from "./card";
import { SymbolIcon } from "./symbol";
import { AppText, Eyebrow, Mono } from "./text";

const styles = StyleSheet.create((theme) => ({
  row: (last: boolean) => ({
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: last ? 0 : 0.5,
    borderColor: theme.hairline,
  }),
  chip: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.surface2,
  },
}));

export function SettingChip({ icon }: { icon: SymbolViewProps["name"] }) {
  return (
    <View style={styles.chip}>
      <SymbolIcon name={icon} size={17} tone="dim" />
    </View>
  );
}

export interface SettingsRowProps {
  icon?: SymbolViewProps["name"];
  label: string;
  detail?: string;
  children?: ReactNode;
  last?: boolean;
}

export function SettingsRow({
  icon,
  label,
  detail,
  children,
  last = false,
}: SettingsRowProps) {
  return (
    <View style={styles.row(last)}>
      {icon ? <SettingChip icon={icon} /> : null}
      <AppText size={15.5} weight="medium">
        {label}
      </AppText>
      <View style={{ flex: 1 }} />
      {detail ? (
        <Mono size={13} tone="faint">
          {detail}
        </Mono>
      ) : null}
      {children}
    </View>
  );
}

export function SettingsGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={{ marginBottom: 22 }}>
      <Eyebrow style={{ paddingHorizontal: 6, paddingBottom: 8 }}>
        {title}
      </Eyebrow>
      <Card style={{ overflow: "hidden" }}>{children}</Card>
    </View>
  );
}
