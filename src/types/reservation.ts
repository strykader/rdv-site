export interface Reservation {
  id: number;
  created_at: string;
  name: string;
  email: string;
  datetime: string;
  note?: string;
  updated_at?: string;
}

export interface ReservationFormData {
  name: string;
  email: string;
  datetime: string;
  note?: string;
} 