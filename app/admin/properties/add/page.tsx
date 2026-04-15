import { Metadata } from "next"
import { AddPropertyForm } from "@/components/admin/property-form"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Add New Property | Luxe Admin",
  description: "Create a new property listing",
}

export default function AddPropertyPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <Link href="/admin/properties">
          <Button variant="ghost" size="sm" className="pl-0 hover:bg-transparent">
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back to Properties
          </Button>
        </Link>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Add New Property</h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Fill in the details below to create a new property listing.
        </p>
      </div>

      <AddPropertyForm />
    </div>
  )
}
