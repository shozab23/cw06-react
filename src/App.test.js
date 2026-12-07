import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Hello World', () => {
    render(<App />);
    expect(screen.getByText('Hello World!')).toBeInTheDocument();
});

test('counter increments when the button is clicked', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Increment'));
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
});

test('search filters the produce list', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Search'), { target: { value: 'app' } });
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('Pineapple')).toBeInTheDocument();
    expect(screen.queryByText('Banana')).not.toBeInTheDocument();
});
