import { render } from "@testing-library/react-native";
import { RadialGlow } from "./radial-glow";

it("renders a glow without crashing", () => {
  const { toJSON } = render(
    <RadialGlow
      size={200}
      stops={[{ offset: 0, color: "#f86e42", opacity: 0.4 }]}
    />,
  );
  expect(toJSON()).toBeTruthy();
});
