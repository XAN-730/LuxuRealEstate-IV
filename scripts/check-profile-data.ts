import { config } from 'dotenv'
import path from 'path'
import { createClient } from '@supabase/supabase-js'

config({ path: path.resolve(__dirname, '../.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

async function check() {
  console.log('--- Checking Tables for Profile Screen ---')
  
  const tables = ['profiles', 'saved_properties', 'visits', 'user_preferences']
  
  for (const table of tables) {
    const { error } = await supabase.from(table).select('id').limit(1)
    if (error) {
      if (error.code === 'PGRST204' || error.code === '42P01') {
        console.log(`❌ Table '${table}' does not exist.`)
      } else {
        console.log(`⚠️ Table '${table}' check error: ${error.message} (Code: ${error.code})`)
      }
    } else {
      console.log(`✅ Table '${table}' exists.`)
    }
  }

  console.log('\n--- Checking Storage Buckets ---')
  const { data: buckets, error: bucketError } = await supabase.storage.listBuckets()
  if (bucketError) {
    console.error('❌ Error listing buckets:', bucketError.message)
  } else {
    const bucketNames = buckets?.map(b => b.name) || []
    console.log('Available buckets:', bucketNames.length > 0 ? bucketNames.join(', ') : 'None')
    if (bucketNames.includes('avatars')) {
      console.log('✅ Bucket "avatars" exists.')
    } else {
      console.log('❌ Bucket "avatars" does not exist.')
    }
  }
}

check().catch(console.error)
