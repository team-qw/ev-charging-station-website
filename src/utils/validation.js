export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

export const isPhone = (value) => {
  const digits = value.replace(/\D/g, '')
  return /^[+\d\s()-]+$/.test(value.trim()) && digits.length >= 10 && digits.length <= 13
}
