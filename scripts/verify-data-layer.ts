import { config } from 'dotenv'
import path from 'path'
import { getProperties, getFeaturedProperties, getPaginatedProperties, getRandomFeaturedProperties } from '../lib/properties'

config({ path: path.resolve(__dirname, '../.env.local') })

async function verify() {
  console.log('--- Verifying Data Access Layer ---')
  
  console.log('\n1. Fetching all properties...')
  const allProperties = await getProperties()
  console.log(`Successfully fetched ${allProperties.length} properties.`)
  if (allProperties.length > 0) {
    console.log(`First property: ${allProperties[0].title} (${allProperties[0].location})`)
  }

  console.log('\n2. Fetching paginated properties (Page 1, Limit 2)...')
  const paginated = await getPaginatedProperties(undefined, 1, 2)
  console.log(`Fetched ${paginated.data.length} properties (Total: ${paginated.total}).`)
  paginated.data.forEach(p => console.log(` - Prop: ${p.title}`))

  console.log('\n3. Fetching random featured properties (Count: 2)...')
  const randomFeatured = await getRandomFeaturedProperties(undefined, 2)
  console.log(`Successfully fetched ${randomFeatured.length} random featured properties.`)
  randomFeatured.forEach(p => console.log(` - Random Featured: ${p.title}`))

  console.log('\n--- Verification Complete ---')
}

verify().catch(console.error)
