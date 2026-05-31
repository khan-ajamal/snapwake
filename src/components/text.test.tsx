import { render } from '@testing-library/react-native';
import { AppText, ClockNum, Display, Eyebrow, Mono } from './text';

it('renders all text atoms with their content', () => {
  const { getByText } = render(
    <>
      <Display>Alarms</Display>
      <ClockNum>6:40</ClockNum>
      <Eyebrow>alarm</Eyebrow>
      <Mono>verifying</Mono>
      <AppText weight="semibold">Save</AppText>
    </>,
  );
  expect(getByText('Alarms')).toBeTruthy();
  expect(getByText('6:40')).toBeTruthy();
  expect(getByText('alarm')).toBeTruthy();
  expect(getByText('verifying')).toBeTruthy();
  expect(getByText('Save')).toBeTruthy();
});
