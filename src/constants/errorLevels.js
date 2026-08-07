/** Error correction levels loaded from content/app.json. */
import appData from '../content/app.json'

export const ERROR_LEVELS = appData.errorLevels ?? [
  { value: 'L', label: 'Low', percent: '7%', description: '~7% damage recovery' },
  { value: 'M', label: 'Medium', percent: '15%', description: '~15% damage recovery' },
]