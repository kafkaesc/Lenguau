// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'node:util';

// React Router v7 needs TextEncoder/TextDecoder, which CRA's jsdom lacks
Object.assign(global, { TextDecoder, TextEncoder });
