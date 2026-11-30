export interface UserProfile { name: string; phone: string; email: string; dob: string; tier: string; points: number }
export interface ShippingAddress { id: string; label: string; detail: string; isDefault: boolean; type: 'home' | 'office' }
