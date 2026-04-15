import { LoginView } from './components/login-view'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Welcome to LuxeEstate | Login',
  description: 'Sign in to your LuxeEstate account to unlock exclusive properties worldwide.',
}

export default function LoginPage() {
  return <LoginView />
}
