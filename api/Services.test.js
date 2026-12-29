/**
 * @format
 */

import axios from 'axios';
import {Alert} from 'react-native';

// Mock axios
jest.mock('axios', () => ({
  create: jest.fn(() => ({
    defaults: {},
    interceptors: {
      request: {use: jest.fn(), eject: jest.fn(), clear: jest.fn()},
      response: {use: jest.fn(), eject: jest.fn(), clear: jest.fn()},
    },
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  })),
}));

// Mock Alert
jest.mock('react-native', () => ({
  Alert: {
    alert: jest.fn(),
  },
}));

describe('HttpClient', () => {
  let mockAxiosInstance;

  beforeAll(() => {
    require('./HttpClient');
    mockAxiosInstance = axios.create.mock.results[0].value;
  });

  test('should create axios client with correct base URL', () => {
    expect(axios.create).toHaveBeenCalledWith(
      expect.objectContaining({
        baseURL: 'https://api.github.com/',
      }),
    );
  });

  test('should have correct timeout configuration', () => {
    expect(axios.create).toHaveBeenCalledWith(
      expect.objectContaining({
        timeout: 1000 * 10,
      }),
    );
  });

  test('should have correct headers', () => {
    expect(axios.create).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      }),
    );
  });

  test('should add request interceptor', () => {
    expect(mockAxiosInstance.interceptors.request.use).toHaveBeenCalled();
  });

  test('should add response interceptor', () => {
    expect(mockAxiosInstance.interceptors.response.use).toHaveBeenCalled();
  });
});
