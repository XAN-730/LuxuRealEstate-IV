import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

async function createTestAgent() {
  const agentId = '00000000-0000-0000-0000-000000000001'
  
  const { data: existing } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', agentId)
    .single()

  if (existing) {
    console.log('Test agent already exists.')
    return agentId
  }

  const { error } = await supabase
    .from('profiles')
    .insert({
      id: agentId,
      full_name: 'Sarah Jenkins',
      email: 'sarah.j@luxe.com',
      avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1374&auto=format&fit=crop',
      role: 'Agent',
      status: 'Active',
      properties_assigned: 5,
      sales_ytd: 1200000
    })

  if (error) {
    console.error('Error creating test agent:', error)
    return null
  }

  console.log('Test agent created successfully.')
  return agentId
}

createTestAgent()
