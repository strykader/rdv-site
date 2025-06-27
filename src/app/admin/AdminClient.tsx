'use client';

import { useState } from 'react';
import { useReservations } from '@/hooks/useReservations';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Alert } from '@/components/ui/Alert';
import { ReservationItem } from '@/components/admin/ReservationItem';
import { ReservationFormData } from '@/types/reservation';
import { AnimatePresence } from 'framer-motion';

export default function AdminPageClient() {
  const { reservations, loading, error, deleteReservation, updateReservation } = useReservations();
  const [actionError, setActionError] = useState<string | null>(null);

  const handleDelete = async (id: number) => {
    setActionError(null);
    try {
      await deleteReservation(id);
    } catch {
      setActionError('Erreur lors de la suppression.');
    }
  };

  const handleUpdate = async (id: number, data: Partial<ReservationFormData>) => {
    setActionError(null);
    try {
      await updateReservation(id, data);
    } catch {
      setActionError('Erreur lors de la modification.');
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-white">Gestion des Réservations</h1>

        {error && <Alert type="error" message={error} />}
        {actionError && <Alert type="error" message={actionError} />}

        {loading && !reservations.length && <LoadingSpinner />}

        {!loading && !error && reservations.length === 0 && (
          <div className="text-gray-500 text-center py-10">Aucune réservation trouvée.</div>
        )}

        <ul className="space-y-4">
          <AnimatePresence>
            {reservations.map((r) => (
              <ReservationItem
                key={r.id}
                reservation={r}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
                isUpdating={loading}
              />
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </main>
  );
} 