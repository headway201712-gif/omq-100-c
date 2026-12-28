const PHONE_RE = /^[0-9+\-()\s#]{8,20}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const WORKPIECE_TYPES = ['機械五金', '精密衝壓件', '電子連接器', '注塑 / 模具件', '橡膠密封圈', '其他']

export const isFilled = (value: string) => value.trim().length > 0 && value.trim().length <= 100
export const isValidPhone = (value: string) => PHONE_RE.test(value.trim())
export const isValidContact = (value: string) => {
  const v = value.trim()
  return v.length <= 100 && (EMAIL_RE.test(v) || PHONE_RE.test(v))
}
