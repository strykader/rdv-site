import type { Metadata } from 'next';
import AdminPageClient from './AdminClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Panneau d'Administration",
  description: 'Gestion des réservations.',
};

export default function AdminPage() {
  return <AdminPageClient />;
} 