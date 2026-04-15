"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, UserCog, ShieldAlert, UserCheck, Shield } from "lucide-react"
import { UserProfile, UserRole } from "@/lib/user-types"
import { cn } from "@/lib/utils"
import { updateUserRole } from "@/lib/users"
import { toast } from "sonner"

interface UserTableProps {
  users: UserProfile[]
  isLoading: boolean
  onUserUpdate: () => void
}

export function UserTable({ users, isLoading, onUserUpdate }: UserTableProps) {
  const [editingUser, setEditingUser] = React.useState<UserProfile | null>(null)
  const [newRole, setNewRole] = React.useState<UserRole | null>(null)
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false)
  const [isUpdating, setIsUpdating] = React.useState(false)

  const handleRoleChangeRequest = (user: UserProfile, role: UserRole) => {
    setEditingUser(user)
    setNewRole(role)
    setIsConfirmOpen(true)
  }

  const handleConfirmRoleChange = async () => {
    if (!editingUser || !newRole) return

    setIsUpdating(true)
    try {
      const { error } = await updateUserRole(editingUser.id, newRole)
      if (error) throw error

      toast.success(`Role for ${editingUser.full_name} updated to ${newRole}`)
      onUserUpdate()
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to update role"
      toast.error(message)
    } finally {
      setIsUpdating(false)
      setIsConfirmOpen(false)
      setEditingUser(null)
      setNewRole(null)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">Active</Badge>
      case "Away":
        return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Away</Badge>
      case "Inactive":
        return <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200">Inactive</Badge>
      case "Suspended":
        return <Badge variant="destructive">Suspended</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Administrator":
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-100"><Shield className="mr-1 h-3 w-3" /> Admin</Badge>
      case "Broker":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100"><ShieldAlert className="mr-1 h-3 w-3" /> Broker</Badge>
      case "Agent":
        return <Badge className="bg-indigo-100 text-indigo-800 border-indigo-200 hover:bg-indigo-100"><UserCheck className="mr-1 h-3 w-3" /> Agent</Badge>
      default:
        return <Badge variant="secondary">{role}</Badge>
    }
  }

  return (
    <div className="rounded-md border bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50/50">
            <TableHead className="w-[300px]">USER DETAILS</TableHead>
            <TableHead>ROLE & STATUS</TableHead>
            <TableHead>PERFORMANCE</TableHead>
            <TableHead className="text-right">ACTIONS</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell><div className="h-10 w-40 bg-slate-100 animate-pulse rounded" /></TableCell>
                <TableCell><div className="h-6 w-24 bg-slate-100 animate-pulse rounded" /></TableCell>
                <TableCell><div className="h-6 w-32 bg-slate-100 animate-pulse rounded" /></TableCell>
                <TableCell><div className="h-8 w-8 ml-auto bg-slate-100 animate-pulse rounded-full" /></TableCell>
              </TableRow>
            ))
          ) : users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center">
                No users found.
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => (
              <TableRow 
                key={user.id}
                className={cn(
                  "transition-colors hover:bg-slate-50/50",
                  editingUser?.id === user.id && "bg-blue-50/50"
                )}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border">
                      <AvatarImage src={user.avatar_url} alt={user.full_name} />
                      <AvatarFallback>{user.full_name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm text-slate-900">{user.full_name}</span>
                      <span className="text-xs text-slate-500">{user.email}</span>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">ID: {user.id.substring(0, 8)}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1.5 items-start">
                    {getRoleBadge(user.role)}
                    {getStatusBadge(user.status)}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-600">Assigned:</span>
                      <span className="text-xs font-bold text-slate-900">{user.properties_assigned} properties</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-600">Sales YTD:</span>
                      <span className="text-xs font-bold text-primary">${user.sales_ytd.toLocaleString()}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Open menu</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel className="text-[10px] font-bold uppercase text-slate-400 mt-2">Change Role</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleRoleChangeRequest(user, "Administrator")}>
                        <Shield className="mr-2 h-4 w-4 text-purple-600" />
                        <span>Make Administrator</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleRoleChangeRequest(user, "Broker")}>
                        <ShieldAlert className="mr-2 h-4 w-4 text-blue-600" />
                        <span>Make Broker</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleRoleChangeRequest(user, "Agent")}>
                        <UserCheck className="mr-2 h-4 w-4 text-indigo-600" />
                        <span>Make Agent</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleRoleChangeRequest(user, "Viewer")}>
                        <UserCog className="mr-2 h-4 w-4 text-slate-600" />
                        <span>Make Viewer</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive"
                        onClick={() => handleRoleChangeRequest(user, "Suspended" as any)}
                      >
                        <ShieldAlert className="mr-2 h-4 w-4" />
                        <span>Suspend User</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will change <strong>{editingUser?.full_name}</strong>&apos;s role to <strong>{newRole}</strong>. 
              This change will take effect immediately across the platform.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpdating}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={(e) => {
                e.preventDefault()
                handleConfirmRoleChange()
              }}
              disabled={isUpdating}
              className="bg-primary text-white hover:bg-primary/90"
            >
              {isUpdating ? "Updating..." : "Confirm Change"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
