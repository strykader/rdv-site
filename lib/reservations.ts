import { supabase } from './supabase';
import { ReservationFormData } from '@/types/reservation';

export async function createReservation(data: ReservationFormData) {
  return supabase.from('reservations').insert([data]);
}

export async function getReservations() {
  return supabase
    .from('reservations')
    .select('*')
    .order('datetime', { ascending: true });
}

export async function deleteReservation(id: number) {
  return supabase.from('reservations').delete().eq('id', id);
}

export async function updateReservation(id: number, data: Partial<ReservationFormData>) {
  return supabase.from('reservations').update(data).eq('id', id);
} 