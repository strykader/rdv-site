'use client';
import React, { useState } from 'react';
import { Reservation, ReservationFormData } from '@/types/reservation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { motion } from 'framer-motion';

interface ReservationItemProps {
  reservation: Reservation;
  onUpdate: (id: number, data: Partial<ReservationFormData>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  isUpdating: boolean;
}

export const ReservationItem: React.FC<ReservationItemProps> = ({ reservation, onUpdate, onDelete, isUpdating }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<ReservationFormData>>({
    name: reservation.name,
    email: reservation.email,
    datetime: reservation.datetime.slice(0, 16), // Format for datetime-local
    note: reservation.note,
  });

  const handleUpdate = async () => {
    await onUpdate(reservation.id, formData);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    await onDelete(reservation.id);
  };

  if (isEditing) {
    return (
      <li className="border rounded-lg p-4 bg-white shadow-md relative space-y-3">
        <div>
          <Input
            id={`name-${reservation.id}`}
            label="Nom"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <Input
            id={`email-${reservation.id}`}
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <Input
            id={`datetime-${reservation.id}`}
            label="Date/Heure"
            type="datetime-local"
            value={formData.datetime}
            onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
          />
        </div>
        <div>
          <Input
            id={`note-${reservation.id}`}
            label="Note"
            type="text"
            value={formData.note || ''}
            onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          />
        </div>
        <div className="flex gap-2 pt-2">
          <Button onClick={handleUpdate} disabled={isUpdating} variant="primary">
            {isUpdating ? <LoadingSpinner /> : 'Sauvegarder'}
          </Button>
          <Button onClick={() => setIsEditing(false)} variant="secondary" className="bg-gray-500 hover:bg-gray-600">
            Annuler
          </Button>
        </div>
      </li>
    );
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="border rounded-lg p-4 bg-white shadow relative"
    >
      <div><b>Nom :</b> {reservation.name}</div>
      <div><b>Email :</b> {reservation.email}</div>
      <div><b>Date/heure :</b> {new Date(reservation.datetime).toLocaleString()}</div>
      {reservation.note && <div><b>Note :</b> {reservation.note}</div>}
      <div className="text-xs text-gray-400 mt-2">Créé le {new Date(reservation.created_at).toLocaleString()}</div>
      <div className="absolute top-4 right-4 flex gap-2">
        <Button onClick={() => setIsEditing(true)} variant="secondary">
          Modifier
        </Button>
        <Button onClick={handleDelete} disabled={isUpdating} variant="destructive">
          {isUpdating ? <LoadingSpinner /> : 'Supprimer'}
        </Button>
      </div>
    </motion.li>
  );
}; 