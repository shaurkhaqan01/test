import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCountryName(countryCode: string, locale = "en") {
  try {
    const regionNames = new Intl.DisplayNames([locale], { type: "region" });
    return regionNames.of(countryCode.toUpperCase());
  } catch (error) {
    console.error("Error getting country name:", error);
    return countryCode; // Fallback to code
  }
}


export function formatToLocalTimestamp(dateString?: string | null): string {
  if (!dateString) return 'N/A';

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid Date';

  // Convert to user's local time and format manually
  const timestamp = date.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short', // gives "Jan", "Feb", "Mar", etc.
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true, // change to true for AM/PM
  }

  );
  return timestamp
}

export function isValidDateValue(value: any) {
  if (!value) return false;
  const date = new Date(value);
  return !isNaN(date.getTime());
}
