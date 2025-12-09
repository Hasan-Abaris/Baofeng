// src/lib/baseUrl.js

// Helper: Get values from localStorage (only works in browser)
const getFromLocalStorage = (key) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key);
  }
  return null;
};

export const getBaseUrl = () => {
  const countryCode = getFromLocalStorage("countryCode") || "in";
  const languageCode = getFromLocalStorage("languageCode") || "en";

  // This matches your old React logic exactly
  return `https://${countryCode}-${languageCode}.onlineparttimejobs.in/api/`;
};

// Optional: fallback if nothing in localStorage
export const getFallbackUrl = () => {
  return "https://onlineparttimejobs.in/api/";
};