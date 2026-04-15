import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-[#EEF6F6]">
      <div className="h-20 bg-white border-b border-mosque/10 w-full" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Main Visuals Skeleton */}
          <div className="lg:col-span-8 space-y-4">
            <Skeleton className="aspect-[16/10] w-full rounded-xl" />
            <div className="flex gap-4">
              <Skeleton className="w-48 aspect-[4/3] rounded-lg" />
              <Skeleton className="w-48 aspect-[4/3] rounded-lg" />
              <Skeleton className="w-48 aspect-[4/3] rounded-lg" />
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="lg:col-span-4 space-y-6">
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>

          {/* Content Area Skeleton */}
          <div className="lg:col-span-8 space-y-8">
            <Skeleton className="h-48 w-full rounded-xl" />
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>
        </div>
      </main>
    </div>
  )
}
