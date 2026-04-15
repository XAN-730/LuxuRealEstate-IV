'use client'

import Link from 'next/link'
import { OAuthButtons } from './oauth-buttons'
import { Separator } from '@/components/ui/separator'

export function LoginView() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
        {/* Branding */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-10 w-10"
            >
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <h1 className="font-playfair text-3xl font-bold tracking-tight text-slate-900">
            Welcome to LuxeEstate
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Unlock exclusive properties worldwide.
          </p>
        </div>

        {/* Auth Methods */}
        <div className="mt-8">
          <OAuthButtons />
          
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <Separator />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-500">Or continue with</span>
            </div>
          </div>

          <div className="text-center text-sm">
            <p className="text-slate-600">
              Don&apos;t have an account?{' '}
              <Link 
                href="/register" 
                className="font-medium text-slate-900 underline-offset-4 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
          <Link href="/privacy" className="hover:text-slate-600 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-slate-600 hover:underline">
            Terms of Service
          </Link>
          <Link href="/help" className="hover:text-slate-600 hover:underline">
            Help Center
          </Link>
        </div>
      </div>
      
      <p className="mt-8 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} LuxeEstate. All rights reserved.
      </p>
    </div>
  )
}
