import React from 'react';
import renderer from 'react-test-renderer';
import FastImageLoad from './FastImageLoad';

jest.mock('react-native-fast-image', () => {
  const FastImage = () => 'FastImage';
  FastImage.priority = {normal: 'normal'};
  FastImage.resizeMode = {contain: 'contain'};
  return FastImage;
});

test('renders correctly', () => {
  const props = {
    style: {},
    uri: '',
  };
  let tree: renderer.ReactTestRenderer;
  renderer.act(() => {
    tree = renderer.create(<FastImageLoad {...props} />);
  });
  expect(tree!.toJSON()).toMatchSnapshot();
});
