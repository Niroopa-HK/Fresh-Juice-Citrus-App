/**
 * Formats a numeric monetary amount as Indian Rupees (INR) using the en-IN locale.
 *
 * @param {number|string} amount - Monetary value to format.
 * @returns {string} Formatted currency string (e.g., "₹120.00", "₹1,500.00").
 */
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatCurrency = (amount) => {
  const numericAmount = Number(amount);
  const safeAmount = Number.isFinite(numericAmount) ? numericAmount : 0;
  return inrFormatter.format(safeAmount);
};
