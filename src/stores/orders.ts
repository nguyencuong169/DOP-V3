import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { defaultOrders } from '../data/orders'
import type { Order } from '../types/order'
function readOrders(): Order[] { try { const raw=localStorage.getItem('dop_v2_orders'); const saved=raw?JSON.parse(raw) as Order[]:null; return Array.isArray(saved)&&saved.length?saved:defaultOrders.map(order=>({...order})) } catch { return defaultOrders.map(order=>({...order})) } }
export const useOrdersStore=defineStore('orders',()=>{
 const items=ref<Order[]>(readOrders())
 watch(items,value=>localStorage.setItem('dop_v2_orders',JSON.stringify(value)),{deep:true})
 function add(order:Order){items.value.unshift(order)}
 function findById(id:string){return items.value.find(order=>order.id===id)}
 return {items,add,findById}
})
