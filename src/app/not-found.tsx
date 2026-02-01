"use client";
// app/not-found.tsx (Minimal)
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-screen h-screen flex items-center justify-center px-4 backdrop-blur ">
      <div className="text-center">
        <div className="text-6xl font-bold text-gray-300 mb-4">404</div>
        <h1 className="text-2xl font-bold text-lime-900 mb-2">
          Page not found
        </h1>
        <p className="text-gray-600 mb-8 max-w-md">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="space-x-4">
          <Link
            href="/"
            className="bg-white text-black  px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
