import { Metadata } from "next"
import { UserDirectory } from "@/components/admin/user-directory"

export const metadata: Metadata = {
  title: "User Directory | Luxe Admin",
  description: "Manage users, roles and performance",
}

export default function UsersPage() {
  return (
    <div className="py-6">
      <UserDirectory />
    </div>
  )
}
