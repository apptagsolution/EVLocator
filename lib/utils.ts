/* ============================================================
   EVLocator — Utility Functions
   ============================================================ */

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Generate a URL-friendly slug from text
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Format price for display
 */
export function formatPrice(price: number | null): string {
  if (price === null) return 'N/A';
  return `₹${price}/kWh`;
}

/**
 * Format power for display
 */
export function formatPower(power: number | null): string {
  if (power === null) return 'N/A';
  return `${power} kW`;
}

/**
 * Format distance for display
 */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km} km`;
}

/**
 * Capitalize first letter of each word
 */
export function titleCase(text: string): string {
  return text.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
}

/**
 * Get charger type badge color
 */
export function getChargerColor(type: string): string {
  const colors: Record<string, string> = {
    CCS2: '#16A34A',
    'Type 2': '#2563EB',
    'DC Fast': '#DC2626',
    CHAdeMO: '#9333EA',
    AC: '#F59E0B',
  };
  return colors[type] || '#6B7280';
}

/**
 * Get status badge info
 */
export function getStatusInfo(status: string): { label: string; color: string } {
  switch (status) {
    case 'open':
      return { label: 'Open Now', color: '#22C55E' };
    case 'closed':
      return { label: 'Closed', color: '#EF4444' };
    case 'coming_soon':
      return { label: 'Coming Soon', color: '#F59E0B' };
    default:
      return { label: status, color: '#6B7280' };
  }
}

/**
 * Generate star rating display
 */
export function generateStars(rating: number): string[] {
  const stars: string[] = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push('full');
    } else if (i - 0.5 <= rating) {
      stars.push('half');
    } else {
      stars.push('empty');
    }
  }
  return stars;
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
