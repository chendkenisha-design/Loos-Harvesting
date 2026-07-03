/**
 * Format a number as Indian Rupees with compact notation for large values.
 */
export function formatCurrency(value: number): string {
  const abs = Math.abs(value);
  let formatted: string;

  if (abs >= 1e7) {
    formatted = `₹${(abs / 1e7).toFixed(2)}Cr`;
  } else if (abs >= 1e5) {
    formatted = `₹${(abs / 1e5).toFixed(2)}L`;
  } else {
    formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(abs);
  }

  return value < 0 ? `-${formatted}` : formatted;
}

/**
 * Format a number as a plain number with smart precision.
 */
export function formatNumber(value: number, maxDecimals = 8): string {
  if (Math.abs(value) === 0) return '0';
  if (Math.abs(value) < 1e-6) return value.toExponential(2);
  if (Math.abs(value) < 0.01) return value.toFixed(6);
  if (Math.abs(value) < 1) return value.toFixed(4);
  if (Math.abs(value) < 1000) return value.toFixed(2);
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

/**
 * Format coin price in INR.
 */
export function formatPrice(value: number): string {
  if (value < 0.0001) return `₹${value.toExponential(2)}`;
  if (value < 1) return `₹${value.toFixed(4)}`;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);
}
