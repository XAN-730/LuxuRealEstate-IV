import { config } from 'dotenv'
import path from 'path'
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'

config({ path: path.resolve(__dirname, '../.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

async function applyMigration() {
  console.log('--- Applying Migration: create_user_profiles_table ---')
  
  const migrationPath = path.resolve(__dirname, '../../supabase/migrations/20260408000000_create_user_profiles_table.sql')
  const sql = fs.readFileSync(migrationPath, 'utf8')

  // We use the SQL API if available, or try to run it via RPC if set up.
  // Note: Standard Supabase JS client doesn't support arbitrary SQL execution for security.
  // However, we can try to use the REST API to execute SQL if we have the service role key.
  
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${supabaseKey}`,
      'apikey': supabaseKey
    },
    body: JSON.stringify({ sql })
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('Migration failed. You might need to run the SQL manually in the Supabase Dashboard SQL Editor.')
    console.error('Error details:', error)
    return false
  }

  console.log('Migration applied successfully (or at least attempted).')
  return true
}

applyMigration().catch(console.error)
