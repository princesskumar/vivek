import { formatDateIndian, formatINR, formatINRNoSymbol, formatAadhaar, formatIndianPhone } from '../constants/india';

// Re-export from constants
export { formatDateIndian, formatINR, formatINRNoSymbol, formatAadhaar, formatIndianPhone };

// Format date to display (e.g., "Jan 1, 2024")
export function formatDateDisplay(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Format date with time (e.g., "Jan 1, 2024, 2:30 PM")
export function formatDateTimeDisplay(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

// Format time only (e.g., "2:30 PM")
export function formatTimeDisplay(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

// Format relative time (e.g., "2 hours ago")
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'Just now';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
  }

  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
}

// Format age from date of birth
export function formatAge(dateOfBirth: Date | string): string {
  const dob = typeof dateOfBirth === 'string' ? new Date(dateOfBirth) : dateOfBirth;
  const now = new Date();

  let years = now.getFullYear() - dob.getFullYear();
  const months = now.getMonth() - dob.getMonth();

  if (months < 0 || (months === 0 && now.getDate() < dob.getDate())) {
    years--;
  }

  if (years < 1) {
    const totalMonths = months < 0 ? 12 + months : months;
    if (totalMonths < 1) {
      const days = Math.floor((now.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24));
      return `${days} day${days !== 1 ? 's' : ''}`;
    }
    return `${totalMonths} month${totalMonths !== 1 ? 's' : ''}`;
  }

  return `${years} year${years !== 1 ? 's' : ''}`;
}

// Format name (capitalize first letter of each word)
export function formatName(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// Format initials from name (e.g., "John Doe" -> "JD")
export function formatInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
}

// Format file size (bytes to human readable)
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

// Format number with Indian numbering system (lakhs, crores)
export function formatNumberIndian(num: number): string {
  if (num === 0) return '0';

  const isNegative = num < 0;
  const absoluteNum = Math.abs(num);

  let formatted: string;

  if (absoluteNum >= 10000000) {
    // Crores
    formatted = `${(absoluteNum / 10000000).toFixed(2)} Cr`;
  } else if (absoluteNum >= 100000) {
    // Lakhs
    formatted = `${(absoluteNum / 100000).toFixed(2)} L`;
  } else if (absoluteNum >= 1000) {
    // Thousands
    formatted = `${(absoluteNum / 1000).toFixed(2)} K`;
  } else {
    formatted = absoluteNum.toString();
  }

  return isNegative ? `-${formatted}` : formatted;
}

// Format duration (minutes to hours and minutes)
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours} hr${hours > 1 ? 's' : ''}`;
  }

  return `${hours} hr${hours > 1 ? 's' : ''} ${remainingMinutes} min`;
}

// Format appointment slot time
export function formatSlotTime(startTime: Date | string, endTime?: Date | string): string {
  const start = typeof startTime === 'string' ? new Date(startTime) : startTime;
  const startStr = start.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (!endTime) {
    return startStr;
  }

  const end = typeof endTime === 'string' ? new Date(endTime) : endTime;
  const endStr = end.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return `${startStr} - ${endStr}`;
}

// Mask sensitive data (e.g., Aadhaar: 1234 **** ****)
export function maskSensitiveData(data: string, visibleStart = 4, visibleEnd = 0): string {
  if (data.length <= visibleStart + visibleEnd) {
    return data;
  }

  const start = data.slice(0, visibleStart);
  const end = visibleEnd > 0 ? data.slice(-visibleEnd) : '';
  const middleLength = data.length - visibleStart - visibleEnd;
  const maskedMiddle = '*'.repeat(Math.min(middleLength, 4)) + '****';

  return `${start} ${maskedMiddle} ${end}`.trim();
}

// Format status with color indicator
export function formatStatus(status: string): { text: string; color: string } {
  const statusMap: Record<string, { text: string; color: string }> = {
    active: { text: 'Active', color: '#16a34a' },
    inactive: { text: 'Inactive', color: '#6b7280' },
    pending: { text: 'Pending', color: '#f59e0b' },
    completed: { text: 'Completed', color: '#16a34a' },
    cancelled: { text: 'Cancelled', color: '#dc2626' },
    confirmed: { text: 'Confirmed', color: '#0d9488' },
    rescheduled: { text: 'Rescheduled', color: '#7c3aed' },
    'in-progress': { text: 'In Progress', color: '#0284c7' },
    'on-hold': { text: 'On Hold', color: '#f59e0b' },
    urgent: { text: 'Urgent', color: '#dc2626' },
    emergency: { text: 'Emergency', color: '#dc2626' },
  };

  return statusMap[status.toLowerCase()] || { text: status, color: '#6b7280' };
}
