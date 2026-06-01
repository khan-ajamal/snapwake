import { render } from "@testing-library/react-native";
import { Text } from "react-native";
import { Card } from "./card";

it("renders its children", () => {
  const { getByText } = render(
    <Card>
      <Text>content</Text>
    </Card>,
  );
  expect(getByText("content")).toBeTruthy();
});
