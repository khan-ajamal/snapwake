import { render } from "@testing-library/react-native";
import { Icon } from "./icon";

describe("Icon", () => {
  it("renders a known icon without crashing", () => {
    const { toJSON } = render(<Icon name="bell" size={24} color="#fff" />);
    expect(toJSON()).toBeTruthy();
  });
});
