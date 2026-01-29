interface LoadingSkeletonProps {
  className?: string
}

export function LoadingSkeleton({ className = "h-12 w-full" }: LoadingSkeletonProps) {
  return (
    <div className={`${className} bg-secondary rounded-lg animate-pulse border border-border`}>
      <div className="h-full w-full bg-gradient-to-r from-transparent via-secondary to-transparent animate-shimmer"></div>
    </div>
  )
}

export default LoadingSkeleton
