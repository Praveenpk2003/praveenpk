import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import About from './About';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';

// Mock styled-components theme provider if needed
import { ThemeProvider } from 'styled-components';
const theme = {
  background: '#fff',
  primary: '#000',
  surface: '#fff',
  text: '#000',
  accent: '#007bff',
};

jest.mock('framer-motion', () => {
  const React = require('react');
  return {
    __esModule: true,
    ...jest.requireActual('framer-motion'),
    motion: new Proxy({}, {
      get: (target, prop) => {
        return React.forwardRef((props, ref) => React.createElement(prop, { ...props, ref }));
      },
    }),
  };
});

describe('About Component', () => {
  test('renders section title and a skill', () => {
    render(
      <I18nextProvider i18n={i18n}>
        <ThemeProvider theme={theme}>
          <About />
        </ThemeProvider>
      </I18nextProvider>
    );
    // Check for section title
    expect(screen.getByText(/About Me/i)).toBeInTheDocument();
    // Check for at least one skill
    expect(screen.getByText(/React/i)).toBeInTheDocument();
  });
}); 