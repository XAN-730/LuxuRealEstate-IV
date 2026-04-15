import { config } from 'dotenv'
import path from 'path'
import { createClient } from '@supabase/supabase-js'

config({ path: path.resolve(__dirname, '../.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

const MOCK_USERS = [
  {
    full_name: 'Sarah Jenkins',
    email: 'sarah.j@luxeestate.com',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    role: 'Administrator',
    status: 'Active',
    properties_assigned: 12,
    sales_ytd: 1250000
  },
  {
    full_name: 'Michael Chen',
    email: 'm.chen@luxeestate.com',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    role: 'Broker',
    status: 'Active',
    properties_assigned: 45,
    sales_ytd: 5400000
  },
  {
    full_name: 'Elena Rodriguez',
    email: 'elena.r@luxeestate.com',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    role: 'Agent',
    status: 'Away',
    properties_assigned: 8,
    sales_ytd: 850000
  },
  {
    full_name: 'David Smith',
    email: 'd.smith@luxeestate.com',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    role: 'Agent',
    status: 'Active',
    properties_assigned: 15,
    sales_ytd: 1100000
  },
  {
    full_name: 'Jessica Lee',
    email: 'j.lee@luxeestate.com',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica',
    role: 'Viewer',
    status: 'Inactive',
    properties_assigned: 0,
    sales_ytd: 0
  }
]

async function seed() {
  console.log('--- Seeding Users to Profiles Table ---')
  
  const { data, error } = await supabase
    .from('profiles')
    .upsert(MOCK_USERS, { onConflict: 'email' })

  if (error) {
    console.error('Error seeding users:', error)
  } else {
    console.log('Successfully seeded 5 mock users.')
  }
}

seed().catch(console.error)
