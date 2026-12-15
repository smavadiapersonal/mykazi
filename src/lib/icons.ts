export const iconNames = [
  'phone',
  'calendar',
  'bell',
  'message',
  'star',
  'file',
  'chart',
  'receipt',
  'scissors',
  'tooth',
  'stethoscope',
  'home',
  'sparkle',
  'check',
] as const

export type IconName = (typeof iconNames)[number]

export const iconOptions = iconNames.map((n) => ({ label: n, value: n }))
