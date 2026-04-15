import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

async function checkAgent() {
  const agentId = '00000000-0000-0000-0000-000000000001'
  
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', agentId)
    .single()

  if (profile) {
    console.log('✅ Agent profile found in public.profiles:', profile.id)
  } else {
    console.log('❌ Agent profile NOT found in public.profiles. Error:', profileError?.message)
  }

  const { data: user, error: userError } = await supabase
    .from('auth.users' as any) // Need bypass to check auth.users if possible
    .select('id')
    .eq('id', agentId)
    .single()

  if (user) {
    console.log('✅ Agent user found in auth.users:', (user as any).id)
  } else {
    console.log('❌ Agent user NOT found in auth.users.')
  }
}

checkAgent()
