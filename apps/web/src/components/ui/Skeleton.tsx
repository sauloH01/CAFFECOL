interface SkeletonProps {
  className?: string;
}

export default function Skeleton({ className = 'h-6 w-full rounded-md bg-stone-200 animate-pulse' }: SkeletonProps) {
  return <div className={className} />;
}
