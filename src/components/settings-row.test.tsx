import { render } from "@testing-library/react-native";
import { Text } from "react-native";
import { SettingsGroup, SettingsRow } from "./settings-row";

it("renders a row label and detail", () => {
  const { getByText } = render(
    <SettingsRow icon="target" label="Default difficulty" detail="One snap" />,
  );
  expect(getByText("Default difficulty")).toBeTruthy();
  expect(getByText("One snap")).toBeTruthy();
});

it("renders row children (e.g. a control)", () => {
  const { getByText } = render(
    <SettingsRow icon="bolt.fill" label="Vibrate">
      <Text>CTRL</Text>
    </SettingsRow>,
  );
  expect(getByText("CTRL")).toBeTruthy();
});

it("renders a group title and its children", () => {
  const { getByText } = render(
    <SettingsGroup title="Wake-up">
      <Text>inside</Text>
    </SettingsGroup>,
  );
  expect(getByText("Wake-up")).toBeTruthy();
  expect(getByText("inside")).toBeTruthy();
});
