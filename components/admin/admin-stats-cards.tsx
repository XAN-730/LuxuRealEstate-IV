import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, CheckCircle2, Clock } from "lucide-react"

interface AdminStatsCardsProps {
  total: number
  active: number
  pending: number
}

export function AdminStatsCards({ total, active, pending }: AdminStatsCardsProps) {
  const stats = [
    {
      title: "Total Listings",
      value: total,
      icon: Building2,
      description: "All properties in your portfolio",
      color: "text-blue-600",
    },
    {
      title: "Active Properties",
      value: active,
      icon: CheckCircle2,
      description: "Live and visible to the public",
      color: "text-emerald-600",
    },
    {
      title: "Pending Sale",
      value: pending,
      icon: Clock,
      description: "Under offer or contract",
      color: "text-amber-600",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
