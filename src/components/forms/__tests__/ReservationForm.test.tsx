import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ReservationForm } from '../ReservationForm';
import { supabase } from '../../../../lib/supabase';

// Mock Supabase client using relative path
jest.mock('../../../../lib/supabase', () => ({
  supabase: {
    from: jest.fn().mockReturnThis(),
    insert: jest.fn(),
  },
}));

describe('ReservationForm', () => {
  beforeEach(() => {
    // Reset mocks before each test
    (supabase.from as jest.Mock).mockClear();
    (supabase.from('reservations').insert as jest.Mock).mockClear();
  });

  it('renders all form fields and a submit button', () => {
    render(<ReservationForm />);
    expect(screen.getByLabelText(/Nom/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Date et heure/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Note/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Réserver/i })).toBeInTheDocument();
  });

  it('shows validation errors for empty required fields', async () => {
    render(<ReservationForm />);
    fireEvent.click(screen.getByRole('button', { name: /Réserver/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Le nom est requis.');
  });

  it('submits the form successfully with valid data', async () => {
    (supabase.from('reservations').insert as jest.Mock).mockResolvedValueOnce({ error: null });

    render(<ReservationForm />);

    fireEvent.change(screen.getByLabelText(/Nom/i), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Date et heure/i), { target: { value: '2025-01-01T12:00' } });

    fireEvent.click(screen.getByRole('button', { name: /Réserver/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Réservation enregistrée avec succès !');

    await waitFor(() => {
      expect(supabase.from('reservations').insert).toHaveBeenCalledWith([
        {
          name: 'Test User',
          email: 'test@example.com',
          datetime: '2025-01-01T12:00',
          note: '',
        },
      ]);
    });
  });

  it('shows an error message if submission to Supabase fails', async () => {
    (supabase.from('reservations').insert as jest.Mock).mockResolvedValueOnce({ error: { message: 'Supabase error' } });

    render(<ReservationForm />);

    fireEvent.change(screen.getByLabelText(/Nom/i), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Date et heure/i), { target: { value: '2025-01-01T12:00' } });

    fireEvent.click(screen.getByRole('button', { name: /Réserver/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Erreur lors de la réservation. Veuillez réessayer.');
  });
}); 