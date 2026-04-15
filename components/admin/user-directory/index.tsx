"use client"

import * as React from "react"
import { Search, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { UserTable } from "./user-table"
import { UserProfile, UserRole } from "@/lib/user-types"
import { getUsers } from "@/lib/users"
import { useDebounce } from "@/lib/utils" // Assume we have a debounce hook or I'll use a simple timeout

export function UserDirectory() {
  const [users, setUsers] = React.useState<UserProfile[]>([])
  const [total, setTotal] = React.useState(0)
  const [isLoading, setIsLoading] = React.useState(true)
  const [search, setSearch] = React.useState("")
  const [role, setRole] = React.useState<UserRole | "All">("All")
  const [page, setPage] = React.useState(1)
  const pageSize = 5

  const fetchUsers = React.useCallback(async () => {
    setIsLoading(true)
    try {
      const { data, total } = await getUsers({
        search,
        role,
        page,
        pageSize,
      })
      setUsers(data)
      setTotal(total)
    } catch (error) {
      console.error("Failed to fetch users:", error)
    } finally {
      setIsLoading(false)
    }
  }, [search, role, page])

  React.useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers()
    }, 300) // Simple debounce
    return () => clearTimeout(timer)
  }, [fetchUsers])

  const totalPages = Math.ceil(total / pageSize)
  const startRange = (page - 1) * pageSize + 1
  const endRange = Math.min(page * pageSize, total)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">User Directory</h1>
          <p className="text-sm text-slate-500">
            Manage your team members, their roles, and monitor their performance.
          </p>
        </div>
        <Button className="bg-primary text-white hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white p-4 rounded-lg border shadow-sm">
        <Tabs value={role} onValueChange={(v) => { setRole(v as any); setPage(1) }} className="w-full sm:w-auto">
          <TabsList className="grid w-full grid-cols-4 sm:w-auto">
            <TabsTrigger value="All">All</TabsTrigger>
            <TabsTrigger value="Agent">Agents</TabsTrigger>
            <TabsTrigger value="Broker">Brokers</TabsTrigger>
            <TabsTrigger value="Administrator">Admins</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search by name or email..."
            className="pl-9 bg-slate-50 border-slate-200 focus:bg-white transition-colors"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
        </div>
      </div>

      <UserTable 
        users={users} 
        isLoading={isLoading} 
        onUserUpdate={fetchUsers} 
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white p-4 rounded-lg border shadow-sm">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-900">{total > 0 ? startRange : 0}</span> to{" "}
          <span className="font-semibold text-slate-900">{endRange}</span> of{" "}
          <span className="font-semibold text-slate-900">{total}</span> users
        </p>

        {totalPages > 1 && (
          <Pagination className="w-auto mx-0">
            <PaginationContent>
              <PaginationItem>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  disabled={page === 1} 
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="gap-1 pl-2.5"
                >
                  <PaginationPrevious className="h-4 w-4" />
                  <span>Previous</span>
                </Button>
              </PaginationItem>
              
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1
                // Basic pagination logic to show current, first, last and surrounding pages
                if (
                  pageNum === 1 || 
                  pageNum === totalPages || 
                  (pageNum >= page - 1 && pageNum <= page + 1)
                ) {
                  return (
                    <PaginationItem key={pageNum} className="hidden sm:inline-block">
                      <PaginationLink
                        onClick={() => setPage(pageNum)}
                        isActive={page === pageNum}
                        className="cursor-pointer"
                      >
                        {pageNum}
                      </PaginationLink>
                    </PaginationItem>
                  )
                } else if (pageNum === page - 2 || pageNum === page + 2) {
                  return <PaginationEllipsis key={pageNum} />
                }
                return null
              })}

              <PaginationItem>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  disabled={page === totalPages} 
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  className="gap-1 pr-2.5"
                >
                  <span>Next</span>
                  <PaginationNext className="h-4 w-4" />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </div>
  )
}
