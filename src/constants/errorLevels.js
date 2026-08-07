/**
 * QR code error correction levels.
 * Higher levels allow more damage before the QR becomes unscannable,
 * but reduce data capacity.
 */

export const ERROR_LEVELS = [
  { value: 'L', label: 'Low', percent: '7%', description: 'Best for simple data — smallest QR' },
  { value: 'M', label: 'Medium', percent: '15%', description: 'Recommended default — good balance' },
  { value: 'Q', label: 'Quartile', percent: '25%', description: 'High recovery — great for logos' },
  { value: 'H', label: 'High', percent: '30%', description: 'Maximum durability — largest QR' },
]