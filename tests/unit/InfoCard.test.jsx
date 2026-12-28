import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import InfoCard from '../../src/components/InfoCard.jsx';

describe('InfoCard', () => {
  it('renders its title, description and optional navigation link', () => {
    render(
      <MemoryRouter>
        <InfoCard title="Build" description="ساخت خروجی" to="/pipeline" linkLabel="جزئیات" />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Build' })).toBeVisible();
    expect(screen.getByText('ساخت خروجی')).toBeVisible();
    expect(screen.getByRole('link', { name: 'جزئیات' })).toHaveAttribute('href', '/pipeline');
  });
});
