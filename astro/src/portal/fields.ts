// The registration form's fields, shared by the form and the server.
export const BUSINESS_TYPES = ['חנות', 'בית מרקחת', 'מטפל/ת', 'אחר'] as const
export const FIELD_MAX = { name: 120, email: 200, phone: 30, business_name: 160, city: 80 } as const
export interface Registration { email: string; name: string; phone: string; business_type: string; business_name: string; city: string }

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f\u2028\u2029]+/g, ' ').trim().slice(0, max)

/** Validated, trimmed registration, or null. */
export function parseRegistration(b: Record<string, unknown>): Registration | null {
  const r: Registration = {
    email: clean(b.email, FIELD_MAX.email).toLowerCase(),
    name: clean(b.name, FIELD_MAX.name),
    phone: clean(b.phone, FIELD_MAX.phone),
    business_type: clean(b.business_type, 40),
    business_name: clean(b.business_name, FIELD_MAX.business_name),
    city: clean(b.city, FIELD_MAX.city),
  }
  const ok = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(r.email) && r.name && r.business_name &&
    /^[\d+\-\s().]+$/.test(r.phone) && r.phone.replace(/\D/g, '').length >= 9 &&
    (BUSINESS_TYPES as readonly string[]).includes(r.business_type)
  return ok ? r : null
}
