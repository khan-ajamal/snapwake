import { render } from "@testing-library/react-native";
import { SymbolIcon } from "./symbol";

it("renders an SF symbol without crashing", () => {
  expect(
    render(<SymbolIcon name="bell.fill" size={16} tone="accent" />).toJSON(),
  ).toBeTruthy();
});
