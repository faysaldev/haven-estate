import { format } from "date-fns";

/**
 * Format a date string for display
 */
export const formatDisplayDate = (dateString: string, formatStr: string = "MMM dd, yyyy"): string => {
  try {
    return format(new Date(dateString), formatStr);
  } catch {
    return dateString;
  }
};

/**
 * Format date with time
 */
export const formatDateTime = (dateString: string): string => {
  try {
    return format(new Date(dateString), "MMM dd, yyyy 'at' h:mm a");
  } catch {
    return dateString;
  }
};

/**
 * Get greeting based on time of day
 */
export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
};

/**
 * Format price for display
 */
export const formatPrice = (price: number, status?: "sale" | "rent"): string => {
  if (status === "rent") {
    return `$${price.toLocaleString("en-US")}/mo`;
  }
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(2)}M`;
  }
  return `$${price.toLocaleString("en-US")}`;
};

/**
 * Format large numbers with K/M suffix
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

/**
 * Get status color configuration for badges
 */
export const getStatusColor = (status: string): { bg: string; text: string; border?: string } => {
  const statusColors: Record<string, { bg: string; text: string; border?: string }> = {
    // Viewing statuses
    pending: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
    confirmed: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
    completed: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
    cancelled: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
    // Request statuses
    unread: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
    responded: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
    // Booking statuses
    active: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
    expired: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
  };

  return statusColors[status.toLowerCase()] || { bg: "bg-gray-50", text: "text-gray-700" };
};

/**
 * Throttle function for scroll events
 */
export const throttle = <T extends (...args: unknown[]) => void>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Debounce function for input events
 */
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Class name merger (simple version)
 */
export const cx = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(" ");
};
