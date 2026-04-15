import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export default function PropertyNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#EEF6F6]">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <Home className="h-12 w-12 text-[#006655]/40" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-[#19322F] mb-4">Property Not Found</h1>
        <p className="text-[#19322F]/60 max-w-md mb-8">
          The property you're looking for might have been sold or removed. 
          Let's find you another sanctuary.
        </p>
        <Link href="/">
          <Button className="bg-[#006655] hover:bg-[#005544] text-white px-8 h-12 rounded-lg font-bold">
            Back to Listings
          </Button>
        </Link>
      </main>

      <Footer />
    </div>
  )
}
