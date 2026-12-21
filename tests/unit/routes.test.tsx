import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderAt } from './renderApp';

describe('routing', () => {
  it('renders the home page hero', async () => {
    renderAt('/');
    expect(
      await screen.findByRole('heading', { level: 1, name: /nature's freshness/i })
    ).toBeInTheDocument();
  });

  it('keeps the header and footer while a page loads', () => {
    renderAt('/products');
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('renders a known product', async () => {
    renderAt('/products/sip-wave-500ml');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'SIP WAVE Active 500ml' })
    ).toBeInTheDocument();
  });

  it('renders 404 for an unknown product instead of another product', async () => {
    renderAt('/products/does-not-exist');
    expect(await screen.findByRole('heading', { level: 1, name: '404' })).toBeInTheDocument();
  });

  it('renders 404 for an unknown URL', async () => {
    renderAt('/no-such-page');
    expect(await screen.findByRole('heading', { level: 1, name: '404' })).toBeInTheDocument();
  });

  it('redirects /login to the home page', async () => {
    renderAt('/login');
    expect(
      await screen.findByRole('heading', { level: 1, name: /nature's freshness/i })
    ).toBeInTheDocument();
  });

  it.each(['/products', '/process', '/quality', '/about', '/faq', '/contact'])(
    '%s has exactly one h1',
    async (path) => {
      renderAt(path);
      await screen.findByRole('heading', { level: 1 });
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    }
  );
});
