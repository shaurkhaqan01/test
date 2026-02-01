import { LoadingSpinner } from "@/components/core/loader/loader";

// app/loading.tsx
export default function Loading() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <LoadingSpinner size="lg" />
    </div>
  );
}
