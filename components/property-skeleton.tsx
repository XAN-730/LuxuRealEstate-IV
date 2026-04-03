import { Skeleton } from "@/components/ui/skeleton"

export function PropertyCardSkeleton({ variant = "standard" }: { variant?: "featured" | "standard" }) {
  const isFeatured = variant === "featured"

  return (
    <div className={`group relative bg-white overflow-hidden rounded-2xl border border-border shadow-sm h-full flex ${isFeatured ? 'flex-col md:flex-row' : 'flex-col'}`}>
      <div className={`relative ${isFeatured ? 'w-full md:w-2/3 aspect-[4/3] md:aspect-auto' : 'aspect-[4/3] w-full'}`}>
        <Skeleton className="h-full w-full" />
      </div>

      <div className={`p-6 flex flex-col justify-between ${isFeatured ? 'w-full md:w-1/3' : 'flex-1'}`}>
        <div>
          <div className="flex justify-between items-start mb-2">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-6 w-1/4" />
          </div>
          <Skeleton className="h-4 w-1/2 mb-6" />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="flex items-center gap-4">
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-4 w-10" />
          </div>
        </div>
      </div>
    </div>
  )
}
