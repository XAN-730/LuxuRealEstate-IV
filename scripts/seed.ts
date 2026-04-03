import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import path from 'path'

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, '../.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1471&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1613977255092-1432c1b4807a?q=80&w=1471&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1613977255162-6c39835848c2?q=80&w=1471&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1449156001935-d28bc1cd7281?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?q=80&w=1467&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=1474&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1472224371017-08207f84aaae?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1374&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1365&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1536376074432-8d63d5929230?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1380&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500315331616-db4f707c24d1?q=80&w=1374&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1384&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1632&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1467&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512915922686-57c11fd9b6b9?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1374&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1464890100898-a385f744067f?q=80&w=1470&auto=format&fit=crop"
]

const MOCK_DATA = [
  {
    title: "The Glass Pavilion",
    location: "Beverly Hills, California",
    price: 5250000,
    beds: 5,
    baths: 4.5,
    area: 4200,
    status: "Exclusive",
    category: "Villa",
    isFeatured: true,
    description: "An architectural masterpiece with floor-to-ceiling glass walls and panoramic views."
  },
  {
    title: "Azure Heights Penthouse",
    location: "Downtown, Vancouver",
    price: 3800000,
    beds: 3,
    baths: 3,
    area: 2100,
    status: "New Arrival",
    category: "Penthouse",
    isFeatured: true,
    description: "Stunning penthouse in the heart of the city with breathtaking mountain and ocean views."
  },
  {
    title: "Forest Sanctuary",
    location: "West Hills, Portland",
    price: 2450000,
    beds: 4,
    baths: 3.5,
    area: 3600,
    status: "Exclusive",
    category: "House",
    isFeatured: true,
    description: "A private retreat nestled in the woods, featuring natural materials and serene surroundings."
  },
  {
    title: "Ocean Whisper",
    location: "Ocean Dr, Miami",
    price: 7900000,
    beds: 6,
    baths: 7,
    area: 6800,
    status: "Exclusive",
    category: "Villa",
    isFeatured: true,
    description: "Ultra-luxury waterfront estate with a private dock and infinity pool."
  },
  {
    title: "Desert Rose Villa",
    location: "Scottsdale, Arizona",
    price: 3100000,
    beds: 4,
    baths: 4,
    area: 3900,
    status: "New Arrival",
    category: "Villa",
    isFeatured: true,
    description: "Modern desert living with seamless indoor-outdoor transition and stunning mountain views."
  },
  {
    title: "Modern Family Home",
    location: "123 Pine St, Seattle",
    price: 850000,
    beds: 3,
    baths: 2,
    area: 120,
    status: "For Sale",
    category: "House",
    description: "Bright and airy family home in a quiet neighborhood near parks and schools."
  },
  {
    title: "Urban Loft",
    location: "456 Elm Ave, Portland",
    price: 3200,
    beds: 1,
    baths: 1,
    area: 85,
    status: "For Rent",
    category: "Apartment",
    description: "Spacious industrial loft with high ceilings and brick walls in the Pearl District."
  },
  {
    title: "Highland Retreat",
    location: "789 Mountain Rd, Bend",
    price: 620000,
    beds: 2,
    baths: 2,
    area: 98,
    status: "For Sale",
    category: "House",
    description: "Cozy cabin in the mountains, perfect for weekend getaways or year-round living."
  },
  {
    title: "Sea View Penthouse",
    location: "321 Ocean Dr, Miami",
    price: 4500,
    beds: 3,
    baths: 3,
    area: 180,
    status: "For Rent",
    category: "Penthouse",
    description: "Luxury penthouse with panoramic ocean views and world-class amenities."
  },
  {
    title: "Central Studio",
    location: "555 Main St, Chicago",
    price: 550000,
    beds: 1,
    baths: 1,
    area: 50,
    status: "For Sale",
    category: "Apartment",
    description: "Modern studio apartment in the heart of downtown Chicago with easy access to transit."
  },
  {
    title: "Garden Villa",
    location: "999 Oak Ln, Austin",
    price: 2800,
    beds: 2,
    baths: 2,
    area: 110,
    status: "For Rent",
    category: "Villa",
    description: "Charming villa with a beautiful private garden in a vibrant neighborhood."
  },
  {
    title: "Skyline Apartment",
    location: "789 High St, New York",
    price: 1250000,
    beds: 2,
    baths: 2,
    area: 105,
    status: "For Sale",
    category: "Apartment",
    description: "Modern apartment with stunning city skyline views in Manhattan."
  },
  {
    title: "Lakeside Cottage",
    location: "123 Water Way, Tahoe",
    price: 950000,
    beds: 3,
    baths: 2,
    area: 140,
    status: "For Sale",
    category: "House",
    description: "Quaint cottage right on the lake, perfect for outdoor enthusiasts."
  },
  {
    title: "Historic Townhouse",
    location: "456 Heritage Sq, Boston",
    price: 1850000,
    beds: 4,
    baths: 3,
    area: 250,
    status: "For Sale",
    category: "House",
    description: "Beautifully restored historic townhouse in a prime Boston location."
  },
  {
    title: "Minimalist Studio",
    location: "321 Zen Garden, San Francisco",
    price: 3500,
    beds: 1,
    baths: 1,
    area: 60,
    status: "For Rent",
    category: "Apartment",
    description: "Sleek, minimalist studio with modern appliances and great natural light."
  },
  {
    title: "Luxury Condo",
    location: "555 Elite Pkwy, Las Vegas",
    price: 750000,
    beds: 2,
    baths: 2,
    area: 115,
    status: "For Sale",
    category: "Apartment",
    description: "Modern condo with access to exclusive amenities and a central location."
  },
  {
    title: "Countryside Manor",
    location: "777 Field Rd, Oxfordshire",
    price: 4250000,
    beds: 7,
    baths: 6,
    area: 550,
    status: "Exclusive",
    category: "House",
    description: "Traditional manor with expansive grounds and classic English charm."
  },
  {
    title: "Modern Bungalow",
    location: "111 Sunshine Ave, Los Angeles",
    price: 1350000,
    beds: 3,
    baths: 2,
    area: 160,
    status: "For Sale",
    category: "House",
    description: "Newly renovated bungalow with a private backyard and modern finishes."
  },
  {
    title: "Beachfront Villa",
    location: "222 Shoreline Dr, Malibu",
    price: 8900000,
    beds: 5,
    baths: 5.5,
    area: 450,
    status: "Exclusive",
    category: "Villa",
    description: "Stunning beachfront villa with direct ocean access and multiple decks."
  },
  {
    title: "City Center Flat",
    location: "333 Metro Plaza, London",
    price: 4000,
    beds: 2,
    baths: 1,
    area: 75,
    status: "For Rent",
    category: "Apartment",
    description: "Convenient city center flat with modern kitchen and excellent transport links."
  },
  {
    title: "Alpine Chalet",
    location: "444 Snow Peak, Aspen",
    price: 3200000,
    beds: 4,
    baths: 3,
    area: 280,
    status: "New Arrival",
    category: "House",
    description: "Luxury ski-in/ski-out chalet with fireplace and vaulted ceilings."
  },
  {
    title: "Suburban Family Home",
    location: "555 Quiet Circle, Plano",
    price: 520000,
    beds: 4,
    baths: 2.5,
    area: 220,
    status: "For Sale",
    category: "House",
    description: "Spacious family home in a great school district with a large backyard."
  },
  {
    title: "Executive Penthouse",
    location: "666 Summit Ave, Singapore",
    price: 12000,
    beds: 3,
    baths: 4,
    area: 320,
    status: "For Rent",
    category: "Penthouse",
    description: "Ultra-modern penthouse with rooftop pool and private elevator."
  },
  {
    title: "Artist Studio",
    location: "777 Creative Way, Berlin",
    price: 1800,
    beds: 1,
    baths: 1,
    area: 65,
    status: "For Rent",
    category: "Apartment",
    description: "Bright artist studio with large windows and open-plan layout."
  },
  {
    title: "Vineyard Estate",
    location: "888 Grapeland, Napa Valley",
    price: 6500000,
    beds: 6,
    baths: 6,
    area: 720,
    status: "Exclusive",
    category: "House",
    description: "Luxury estate with private vineyard, wine cellar, and guest house."
  }
]

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function seed() {
  console.log('Seeding properties...')

  // Try to delete existing properties, but don't fail if RLS blocks it
  try {
    const { error: deleteError } = await supabase.from('properties').delete().neq('id', '00000000-0000-0000-0000-000000000000')
    if (deleteError) {
      console.warn('Could not delete existing properties (likely RLS). Proceeding with upsert.')
    }
  } catch (e) {
    console.warn('Delete failed. Proceeding with upsert.')
  }

  const propertiesToInsert = MOCK_DATA.map((p, index) => {
    const locationParts = p.location.split(', ')
    const city = locationParts[0]
    const state = locationParts[1] || ''
    
    // Ensure 25 images by cycling through PLACEHOLDER_IMAGES
    const images = []
    for (let i = 0; i < 25; i++) {
      images.push(PLACEHOLDER_IMAGES[(index + i) % PLACEHOLDER_IMAGES.length])
    }

    const title = p.title
    const slug = generateSlug(title + '-' + Date.now())

    const tags = [p.status]
    if (p.isFeatured) {
      tags.push('Featured')
    }

    return {
      title: title,
      slug: slug,
      price: p.price,
      address: p.location,
      city: city,
      state: state,
      description: p.description,
      type: p.status === 'For Rent' ? 'rent' : 'sale',
      category: p.category,
      beds: p.beds,
      baths: Math.floor(p.baths),
      sqm: p.area,
      images: images,
      tags: tags,
      amenities: ['Pool', 'Gym', 'Parking', 'Wi-Fi', 'AC'], // Standard amenities for seeding
      is_featured: p.isFeatured || false
    }
  })

  const { data, error } = await supabase.from('properties').upsert(propertiesToInsert, { onConflict: 'slug' }).select()

  if (error) {
    console.error('Error seeding properties:', error)
  } else {
    console.log(`Successfully seeded/updated ${data.length} properties.`)
  }
}

seed()
