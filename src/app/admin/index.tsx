import type { Metadata } from 'next';
import AdminClient from './AdminClient';

export const metadata: Metadata = {
  title: "Panneau d'Administration",
  description: 'Gestion des réservations.',
};

export default function AdminPage() {
  return <AdminClient />;
}