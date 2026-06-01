import { render } from "@testing-library/react-native";
import { SnapLogo } from "./snap-logo";

it("renders the brand mark (accent fill via withUnistyles)", () => {
  expect(render(<SnapLogo size={48} />).toJSON()).toBeTruthy();
});

it("renders the bar-less variant", () => {
  expect(render(<SnapLogo size={48} bar={false} />).toJSON()).toBeTruthy();
});
