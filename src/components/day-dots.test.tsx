import { render } from "@testing-library/react-native";
import { DayDots } from "./day-dots";

it('shows "once" when there are no repeat days', () => {
  expect(render(<DayDots days={[]} />).getByText("once")).toBeTruthy();
});

it('shows "every day" when all seven days are set', () => {
  expect(
    render(<DayDots days={[0, 1, 2, 3, 4, 5, 6]} />).getByText("every day"),
  ).toBeTruthy();
});

it("renders seven day-letters for a partial set", () => {
  const { getByTestId, queryByText } = render(
    <DayDots days={[1, 2, 3, 4, 5]} />,
  );
  expect(getByTestId("day-dots").props.children).toHaveLength(7);
  expect(queryByText("once")).toBeNull();
});
