import { useEffect, useState, useCallback } from 'react';
import { getReservations, deleteReservation as deleteReservationApi, updateReservation as updateReservationApi } from '../../lib/reservations';
import { Reservation, ReservationFormData } from '../types/reservation';
import { PostgrestError } from '@supabase/supabase-js';

export function useReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReservations = useCallback(() => {
    setLoading(true);
    getReservations()
      .then(({ data, error }: { data: Reservation[] | null, error: PostgrestError | null }) => {
        if (error) setError('Erreur lors du chargement des réservations');
        else setReservations(data || []);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  const deleteReservation = async (id: number) => {
    setLoading(true);
    setError(null);
    const { error } = await deleteReservationApi(id);
    if (error) setError('Erreur lors de la suppression.');
    fetchReservations();
  };

  const updateReservation = async (id: number, data: Partial<ReservationFormData>) => {
    setLoading(true);
    setError(null);
    const { error } = await updateReservationApi(id, data);
    if (error) setError('Erreur lors de la modification.');
    fetchReservations();
  };

  return { reservations, loading, error, deleteReservation, updateReservation };
} 