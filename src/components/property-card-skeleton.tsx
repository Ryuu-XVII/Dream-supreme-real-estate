import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function PropertyCardSkeleton() {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all border-border shadow-sm">
      {/* Image Skeleton */}
      <CardHeader className="p-0">
        <Skeleton className="h-64 w-full rounded-none" />
      </CardHeader>
      
      {/* Content Skeleton */}
      <CardContent className="flex-1 p-5">
        <div className="flex items-start justify-between gap-2">
          {/* Price */}
          <Skeleton className="h-7 w-32" />
          {/* Badge */}
          <Skeleton className="h-5 w-16" />
        </div>
        
        {/* Title */}
        <Skeleton className="h-6 w-3/4 mt-4" />
        
        {/* Suburb */}
        <Skeleton className="h-4 w-1/2 mt-2" />
        
        {/* Features Row */}
        <div className="mt-6 flex flex-wrap gap-4">
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-5 w-16" />
        </div>
      </CardContent>
      
      {/* Footer Skeleton */}
      <CardFooter className="flex items-center justify-between border-t border-border/50 bg-muted/20 p-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </CardFooter>
    </Card>
  );
}
