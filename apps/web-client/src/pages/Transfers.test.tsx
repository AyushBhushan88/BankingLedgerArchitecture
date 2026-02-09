import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Transfers } from './Transfers';
import { describe, it, expect, vi } from 'vitest';
import { ToastProvider } from '../components/ui/ToastProvider';

// Mock the dependencies
vi.mock('../components/ui/ToastProvider', async () => {
  const actual = await vi.importActual('../components/ui/ToastProvider');
  return {
    ...actual,
    useToast: () => ({
      addToast: vi.fn(),
    }),
    ToastProvider: ({ children }: any) => <div>{children}</div>
  };
});

// Mock GlassCard to simplify DOM
vi.mock('../components/ui/GlassCard', () => ({
  GlassCard: ({ children, className }: any) => <div className={className}>{children}</div>
}));

describe('Transfers Page Integration', () => {
  it('validates form inputs before submitting', async () => {
    render(
      <ToastProvider>
        <Transfers />
      </ToastProvider>
    );

    const submitBtn = screen.getByRole('button', { name: /send funds/i });
    
    // 1. Try submitting empty
    await userEvent.click(submitBtn);
    
    // 2. Expect validation errors
    // We match the actual Zod error messages visible in the DOM
    await waitFor(() => {
      // Matches "Please enter a valid email address"
      expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
      
      // Matches "Invalid input: expected number, received NaN"
      // (This happens because empty number input becomes NaN in React Hook Form)
      expect(screen.getByText(/expected number/i)).toBeInTheDocument();
    });
  });

  it('submits successfully with valid data', async () => {
    render(
      <ToastProvider>
        <Transfers />
      </ToastProvider>
    );

    // 1. Fill out the form
    // Note: getByLabelText now works because we fixed the Input component!
    await userEvent.type(screen.getByLabelText(/recipient email/i), 'john@example.com');
    await userEvent.type(screen.getByLabelText(/amount/i), '50.00');
    
    // 2. Submit
    await userEvent.click(screen.getByRole('button', { name: /send funds/i }));

    // 3. Expect Loading State
    expect(screen.getByRole('button')).toBeDisabled();

    // 4. Expect Success (after timeout)
    await waitFor(() => {
      expect(screen.getByRole('button')).not.toBeDisabled();
      expect(screen.getByLabelText(/recipient email/i)).toHaveValue('');
    }, { timeout: 2500 });
  });
});