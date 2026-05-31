import { render } from '@testing-library/react-native';
import { Icon } from './icon';
import { SnapMark } from './snap-mark';

describe('Icon', () => {
  it('renders a known icon without crashing', () => {
    const { toJSON } = render(<Icon name="bell" size={24} color="#fff" />);
    expect(toJSON()).toBeTruthy();
  });
});

describe('SnapMark', () => {
  it('renders with and without the horizon bar', () => {
    expect(render(<SnapMark size={120} color="#f86e42" />).toJSON()).toBeTruthy();
    expect(render(<SnapMark size={120} color="#f86e42" bar={false} />).toJSON()).toBeTruthy();
  });
});
