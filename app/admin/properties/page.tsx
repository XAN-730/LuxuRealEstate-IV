import { getAgentProperties, getAgentPropertiesStats } from "@/lib/properties"
import { AdminStatsCards } from "@/components/admin/admin-stats-cards"
import { AdminPropertyTable } from "@/components/admin/admin-property-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle, Filter } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

interface PageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function AdminPropertiesPage({ searchParams }: PageProps) {
  const { page } = await searchParams
  const currentPage = parseInt(page || "1", 10)
  const limit = 5

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed rounded-lg p-12 text-center">
        <h2 className="text-xl font-bold mb-2">Access Denied</h2>
        <p className="text-muted-foreground mb-4">You must be logged in to manage properties.</p>
        <Link href="/login">
          <Button>Go to Login</Button>
        </Link>
      </div>
    )
  }

  const agentId = user.id

  let propertiesData = { data: [], total: 0 }
  let stats = { total: 0, active: 0, pending: 0 }
  let error = null

  try {
    // Fetch stats and properties in parallel
    const [statsResult, propertiesResult] = await Promise.all([
      getAgentPropertiesStats(agentId, supabase),
      getAgentProperties(agentId, currentPage, limit, supabase)
    ])

    stats = statsResult
    propertiesData = propertiesResult
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Failed to fetch properties"
    console.error("Error fetching properties for admin:", e)
    error = errorMessage
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Properties</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track your property listings performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Link href="/admin/properties/add">
            <Button size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Property
            </Button>
          </Link>
        </div>
      </div>

      {error ? (
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-md">
          <p className="font-semibold text-sm">Error: {error}</p>
          <p className="text-xs mt-1">Please check your database connection and environment variables.</p>
        </div>
      ) : (
        <>
          {/* Stats */}
          <AdminStatsCards 
            total={stats.total} 
            active={stats.active} 
            pending={stats.pending} 
          />

          {/* Table */}
          <AdminPropertyTable 
            properties={propertiesData.data} 
            total={propertiesData.total} 
            currentPage={currentPage}
            limit={limit}
          />
        </>
      )}
    </div>
  )
}
