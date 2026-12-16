/** A phone number we can call back: 10 to 15 digits once spaces, dashes, dots and brackets are removed. */
export const isPhone = (s: string) => {
  const digits = s.replace(/\D/g, '')
  return /^[+\d\s().-]+$/.test(s.trim()) && digits.length >= 10 && digits.length <= 15
}
