import React from 'react';
import renderer from 'react-test-renderer';
import Loading from './Loading';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

test('renders correctly', () => {
  let tree: renderer.ReactTestRenderer;
  renderer.act(() => {
    tree = renderer.create(<Loading />);
  });
  expect(tree!.toJSON()).toMatchSnapshot();
});
