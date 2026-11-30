export type OrderStatus = 'pending' | 'shipping' | 'delivered' | 'cancelled'
export interface OrderItem { id: string; qty: number }
export interface Order { id: string; dateLabel: string; isoDate: string; statusKey: OrderStatus; status: string; statusNote: string; items: OrderItem[]; total: number }
