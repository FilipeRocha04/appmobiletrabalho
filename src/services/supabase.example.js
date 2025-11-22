// Arquivo de configuração do Supabase (local).
// Este arquivo contém a URL do projeto e a chave ANON pública.
// Mantenha este arquivo local e não o compartilhe em repositórios públicos se não quiser expor a chave.

import { createClient } from '@supabase/supabase-js';

// Project URL
const supabaseUrl = 'https://cddfmeickfiaqeitbrkh.supabase.co';

// Public anon key (for client-side). Provided by user.
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNkZGZtZWlja2ZpYXFlaXRicmtoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4MTg5NzYsImV4cCI6MjA3OTM5NDk3Nn0.fEw9D9vN3WX2GS64zbPLW8bGAAANubN7jeYS1qmDJsQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Uso:
// import { supabase } from './supabase.example';
// const { data, error } = await supabase.from('products').select('*');