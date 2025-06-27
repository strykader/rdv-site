import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Prendre un Rendez-vous',
  description: 'Remplissez le formulaire pour réserver votre créneau.',
};

export default function Home() {
  return <HomePageClient />;
}
