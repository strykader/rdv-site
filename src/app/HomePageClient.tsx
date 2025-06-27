'use client';
import { motion } from 'framer-motion';
import { ReservationForm } from '@/components/forms/ReservationForm';
import { Card } from '@/components/ui/Card';

export default function HomePageClient() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100 dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-lg">
          <h1 className="text-3xl font-bold mb-2 text-center text-gray-800 dark:text-white">
            Prendre un rendez-vous
          </h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
            Remplissez le formulaire ci-dessous pour réserver votre créneau.
          </p>
          <ReservationForm />
        </Card>
      </motion.div>
    </main>
  );
}
