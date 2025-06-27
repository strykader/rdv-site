  -- Configuration de la base de données pour le projet RDV-SITE
  -- À exécuter dans le SQL Editor de Supabase

  -- Création de la table reservations
  CREATE TABLE reservations (
    id BIGSERIAL PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    datetime TIMESTAMP WITH TIME ZONE NOT NULL,
    note TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );

  -- Création d'un index sur datetime pour optimiser les requêtes
  CREATE INDEX idx_reservations_datetime ON reservations(datetime);

  -- Création d'un index sur email pour optimiser les recherches
  CREATE INDEX idx_reservations_email ON reservations(email);

  -- Fonction pour mettre à jour updated_at automatiquement
  CREATE OR REPLACE FUNCTION update_updated_at_column()
  RETURNS TRIGGER AS $$
  BEGIN
      NEW.updated_at = NOW();
      RETURN NEW;
  END;
  $$ language 'plpgsql';

  -- Trigger pour mettre à jour updated_at
  CREATE TRIGGER update_reservations_updated_at 
      BEFORE UPDATE ON reservations 
      FOR EACH ROW 
      EXECUTE FUNCTION update_updated_at_column();

  -- Politique RLS pour permettre l'insertion publique
  ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

  -- Politique pour permettre l'insertion de nouvelles réservations
  CREATE POLICY "Allow public insert" ON reservations
    FOR INSERT WITH CHECK (true);

  -- Politique pour permettre la lecture de toutes les réservations (pour admin)
  CREATE POLICY "Allow public read" ON reservations
    FOR SELECT USING (true);

  -- Politique pour permettre la mise à jour (optionnel, pour admin)
  CREATE POLICY "Allow public update" ON reservations
    FOR UPDATE USING (true);

  -- Politique pour permettre la suppression (optionnel, pour admin)
  CREATE POLICY "Allow public delete" ON reservations
    FOR DELETE USING (true); 