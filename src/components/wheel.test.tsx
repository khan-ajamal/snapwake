import { fireEvent, render } from "@testing-library/react-native";
import { Wheel } from "./wheel";

it("calls onChange with the item the scroll settled on", () => {
  const onChange = jest.fn();
  const { getByTestId } = render(
    <Wheel
      testID="hours"
      items={[1, 2, 3, 4, 5, 6]}
      value={1}
      onChange={onChange}
    />,
  );

  // settle two items down (2 * 46 = 92) → index 2 → items[2] === 3
  fireEvent(getByTestId("hours"), "momentumScrollEnd", {
    nativeEvent: { contentOffset: { y: 92 } },
  });
  expect(onChange).toHaveBeenCalledWith(3);
});

it("does not fire onChange when it settles on the current value", () => {
  const onChange = jest.fn();
  const { getByTestId } = render(
    <Wheel testID="hours" items={[1, 2, 3]} value={1} onChange={onChange} />,
  );

  fireEvent(getByTestId("hours"), "momentumScrollEnd", {
    nativeEvent: { contentOffset: { y: 0 } },
  });
  expect(onChange).not.toHaveBeenCalled();
});
