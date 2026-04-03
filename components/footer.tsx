import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full border-t bg-white px-4 py-12 lg:px-8">
      <div className="container mx-auto grid gap-12 md:grid-cols-4 lg:grid-cols-5">
        <div className="md:col-span-2">
          <Link href="/" className="mb-6 block text-2xl font-serif font-bold tracking-tight text-primary">
            Luxe Real Estate
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground leading-relaxed">
            Sophisticated properties for the discerning eye. We provide access to the world's most exclusive real estate listings.
          </p>
        </div>
        
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">Services</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="/buy" className="hover:text-primary transition-colors">Buy</Link></li>
            <li><Link href="/rent" className="hover:text-primary transition-colors">Rent</Link></li>
            <li><Link href="/sell" className="hover:text-primary transition-colors">Sell</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">Company</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><Link href="/agents" className="hover:text-primary transition-colors">Our Agents</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">Legal</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto mt-12 border-t pt-8 text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} LuxeEstate. All rights reserved.</p>
      </div>
    </footer>
  )
}
