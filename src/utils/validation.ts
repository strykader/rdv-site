import { ReservationFormData } from '@/types/reservation';

export function validateReservation(data: ReservationFormData): string | null {
  if (!data.name.trim()) return 'Le nom est requis.';
  if (!data.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) return 'Email invalide.';
  if (!data.datetime.trim()) return 'La date et l\'heure sont requises.';
  // Ajoutez d'autres règles si besoin
  return null;
} 