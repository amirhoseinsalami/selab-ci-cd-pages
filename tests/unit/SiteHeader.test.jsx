import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import SiteHeader from '../../src/components/SiteHeader.jsx';

describe('SiteHeader', () => {
  it('renders all routes and marks the active link', () => {
    render(
      <MemoryRouter initialEntries={['/pipeline']}>
        <SiteHeader />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'خانه' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'پایپ‌لاین' })).toHaveAttribute('href', '/pipeline');
    expect(screen.getByRole('link', { name: 'پایپ‌لاین' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'استقرار' })).toHaveAttribute('href', '/deployment');
  });
});
