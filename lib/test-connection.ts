import { supabase } from './supabase'

export async function testSupabaseConnection() {
  try {
    // Test de connexion simple
    const { error } = await supabase
      .from('reservations')
      .select('count')
      .limit(1)

    if (error) {
      console.error('Erreur de connexion Supabase:', error)
      return false
    }

    console.log('✅ Connexion Supabase réussie!')
    return true
  } catch (error) {
    console.error('❌ Erreur lors du test de connexion:', error)
    return false
  }
} 