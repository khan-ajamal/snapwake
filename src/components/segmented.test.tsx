import { fireEvent, render } from '@testing-library/react-native';
import { Segmented } from './segmented';

const OPTIONS = [
  { value: 'gentle', label: 'Gentle' },
  { value: 'cheeky', label: 'Cheeky' },
  { value: 'savage', label: 'Savage' },
] as const;

it('calls onChange with the chosen segment value', () => {
  const onChange = jest.fn();
  const { getByText } = render(
    <Segmented options={[...OPTIONS]} value="gentle" onChange={onChange} />,
  );
  fireEvent.press(getByText('Savage'));
  expect(onChange).toHaveBeenCalledWith('savage');
});
