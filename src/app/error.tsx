// app/error.tsx
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // In production, don't expose detailed error messages
  const isProduction = process.env.NODE_ENV === "production";

  return (
    <div className="error-boundary w-screen h-screen">
      <h2>Something went wrong!</h2>

      {/* Show detailed error only in development */}
      {!isProduction && (
        <details className="mb-4 p-4  rounded">
          <summary>Error Details (Development Only)</summary>
          <pre className="text-sm mt-2">{error.message}</pre>
        </details>
      )}

      <button onClick={reset}>Try Again</button>

      {/* Production-specific help */}
      {isProduction && (
        <div className="mt-4 text-sm text-gray-600">
          If the problem persists, please contact support.
        </div>
      )}
    </div>
  );
}
