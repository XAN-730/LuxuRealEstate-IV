import { config } from 'dotenv'
import path from 'path'
import '@testing-library/jest-dom'

config({ path: path.resolve(__dirname, '.env.local') })
