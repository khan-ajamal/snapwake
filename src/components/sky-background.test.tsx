import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { SkyBackground } from './sky-background';

it('renders children over a sky', () => {
  const { getByText } = render(
    <SkyBackground>
      <Text>hello</Text>
    </SkyBackground>,
  );
  expect(getByText('hello')).toBeTruthy();
});

it('renders night celestial details behind content', () => {
  const { getByTestId, getAllByTestId } = render(
    <SkyBackground>
      <Text>hello</Text>
    </SkyBackground>,
  );

  expect(getByTestId('night-moon')).toBeTruthy();
  expect(getAllByTestId('night-star')).toHaveLength(40);
});
