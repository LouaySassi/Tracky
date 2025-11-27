import React from 'react';

export interface LoadingSkeletonProps {
  variant?: 'text' | 'card' | 'circle' | 'rectangle';
  width?: string;
  height?: string;
  className?: string;
  count?: number;
}

export function LoadingSkeleton({
  variant = 'text',
  width,
  height,
  className = '',
  count = 1,
}: LoadingSkeletonProps) {
  const baseStyles = `
    bg-background-tertiary
    animate-pulse
    rounded
  `;

  const variantStyles = {
    text: 'h-4 w-full rounded',
    card: 'h-32 w-full rounded-lg',
    circle: 'rounded-full',
    rectangle: 'rounded-lg',
  };

  const style: React.CSSProperties = {};
  if (width) style.width = width;
  if (height) style.height = height;

  const skeletonElement = (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`.trim()}
      style={style}
      aria-label="Loading..."
      role="status"
    />
  );

  if (count === 1) {
    return skeletonElement;
  }

  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>{skeletonElement}</div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Month Navigation Skeleton */}
      <div className="flex items-center justify-between">
        <LoadingSkeleton variant="circle" width="48px" height="48px" />
        <LoadingSkeleton variant="text" width="200px" height="32px" />
        <LoadingSkeleton variant="circle" width="48px" height="48px" />
      </div>

      {/* Remaining Funds Skeleton */}
      <LoadingSkeleton variant="card" height="200px" />

      {/* Monthly Bills Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <LoadingSkeleton variant="card" height="250px" />
        <LoadingSkeleton variant="card" height="250px" />
        <LoadingSkeleton variant="card" height="250px" />
      </div>

      {/* Expenses Skeleton */}
      <LoadingSkeleton variant="card" height="300px" />

      {/* Savings Skeleton */}
      <LoadingSkeleton variant="card" height="350px" />

      {/* Goals Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LoadingSkeleton variant="card" height="200px" />
        <LoadingSkeleton variant="card" height="200px" />
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-background-secondary border border-border rounded-lg p-6 space-y-4">
      <LoadingSkeleton variant="text" width="60%" height="24px" />
      <LoadingSkeleton variant="text" count={3} />
      <LoadingSkeleton variant="rectangle" height="100px" />
    </div>
  );
}
