import { config } from 'dotenv'
import path from 'path'
import { getPropertiesCount, getFilteredProperties } from '../lib/properties'

config({ path: path.resolve(__dirname, '../.env.local') })

async function runTest() {
  console.log('🚀 Iniciando Prueba de Filtros...\n')
  
  // 1. Prueba de Conteo Total
  const total = await getPropertiesCount({})
  console.log(`📊 Total de propiedades visibles: ${total}`)

  if (total === 0) {
    console.log('⚠️ No se encontraron propiedades visibles. Asegúrate de haber ejecutado: UPDATE properties SET is_draft = false;')
    return
  }

  // 2. Prueba de Filtro de Precio
  console.log('\n🔍 Probando filtro de precio: $1,000,000 - $5,000,000...')
  const priceCount = await getPropertiesCount({ minPrice: 1000000, maxPrice: 5000000 })
  console.log(`✅ Resultados encontrados: ${priceCount}`)

  // 3. Prueba de Habitaciones (Ej: 3+)
  console.log('\n🛏️ Probando filtro de habitaciones: 3+ recámaras...')
  const bedsCount = await getPropertiesCount({ beds: 3 })
  console.log(`✅ Resultados encontrados: ${bedsCount}`)

  // 4. Prueba de Ubicación
  console.log('\n📍 Probando filtro de ubicación: "Beverly"...')
  const { data: results } = await getFilteredProperties({ location: 'Beverly' }, 1, 1)
  if (results.length > 0) {
    console.log(`✅ Encontrada: "${results[0].title}" en ${results[0].location}`)
  } else {
    console.log('ℹ️ No hay propiedades con "Beverly" en la dirección.')
  }

  console.log('\n✨ Prueba completada con éxito.')
}

runTest().catch(console.error)
