import React, { useState } from 'react';
import { ReservationFormData } from '@/types/reservation';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { validateReservation } from '@/utils/validation';
import { supabase } from '../../../lib/supabase';

export const ReservationForm: React.FC = () => {
  const [form, setForm] = useState<ReservationFormData>({
    name: '',
    email: '',
    datetime: '',
    note: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const validationError = validateReservation(form);
    if (validationError) {
      setError(validationError);
      return;
    }
    setLoading(true);
    const { error } = await supabase.from('reservations').insert([form]);
    setLoading(false);
    if (error) {
      setError("Erreur lors de la réservation. Veuillez réessayer.");
    } else {
      setSuccess("Réservation enregistrée avec succès !");
      setForm({ name: '', email: '', datetime: '', note: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && <Alert type="error" message={error} />}
      {success && <Alert type="success" message={success} />}
      <Input
        id="name"
        label="Nom"
        type="text"
        placeholder="Votre nom"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        required
      />
      <Input
        id="email"
        label="Email"
        type="email"
        placeholder="votre@email.com"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        required
      />
      <Input
        id="datetime"
        label="Date et heure"
        type="datetime-local"
        value={form.datetime}
        onChange={e => setForm({ ...form, datetime: e.target.value })}
        required
      />
      <Input
        id="note"
        label="Note (optionnel)"
        type="text"
        placeholder="Détails supplémentaires"
        value={form.note}
        onChange={e => setForm({ ...form, note: e.target.value })}
      />
      <div className="flex items-center gap-4 pt-2">
        <Button type="submit" disabled={loading} variant="primary">
          Réserver
        </Button>
        {loading && <LoadingSpinner />}
      </div>
    </form>
  );
}; 