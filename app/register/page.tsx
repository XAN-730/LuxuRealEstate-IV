import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
        <div className="text-center">
          <h1 className="font-playfair text-3xl font-bold tracking-tight text-slate-900">
            Join LuxeEstate
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Create an account to save your favorite properties and receive exclusive updates.
          </p>
        </div>
        
        <div className="mt-8 space-y-4">
          <p className="text-center text-sm text-slate-500">
            Registration is currently available via social login for security and convenience.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/login" 
              className="text-sm font-medium text-slate-900 underline-offset-4 hover:underline"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
