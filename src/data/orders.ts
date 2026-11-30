import type { Order } from '../types/order'
export const defaultOrders = [
      {
        id: 'DOP241128-0038',
        dateLabel: '28/11/2026 • 10:24',
        isoDate: '2026-11-28',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 28/11/2026',
        items: [
          { id: 'p1', qty: 2 },
          { id: 'p2', qty: 1 },
          { id: 'p5', qty: 2 },
          { id: 'p4', qty: 1 },
          { id: 'p3', qty: 1 }
        ],
        total: 99000
      },
      {
        id: 'DOP241126-0029',
        dateLabel: '26/11/2026 • 14:08',
        isoDate: '2026-11-26',
        statusKey: 'shipping',
        status: 'Đang giao',
        statusNote: 'Dự kiến: 26/11/2026 (15:30)',
        items: [
          { id: 'p4', qty: 2 },
          { id: 'p3', qty: 1 },
          { id: 'p2', qty: 1 },
          { id: 'p1', qty: 1 }
        ],
        total: 72000
      },
      {
        id: 'DOP241125-0027',
        dateLabel: '25/11/2026 • 09:16',
        isoDate: '2026-11-25',
        statusKey: 'pending',
        status: 'Chờ xác nhận',
        statusNote: 'Đang xử lý đơn hàng',
        items: [
          { id: 'p1', qty: 2 },
          { id: 'p5', qty: 3 },
          { id: 'p2', qty: 2 },
          { id: 'p4', qty: 2 },
          { id: 'p3', qty: 1 }
        ],
        total: 118000
      },
      {
        id: 'DOP241122-0021',
        dateLabel: '22/11/2026 • 16:37',
        isoDate: '2026-11-22',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 22/11/2026',
        items: [
          { id: 'p2', qty: 2 },
          { id: 'p3', qty: 1 },
          { id: 'p4', qty: 2 },
          { id: 'p1', qty: 1 }
        ],
        total: 85000
      },
      {
        id: 'DOP241118-0019',
        dateLabel: '18/11/2026 • 11:02',
        isoDate: '2026-11-18',
        statusKey: 'cancelled',
        status: 'Đã hủy',
        statusNote: 'Đơn hàng đã được hủy',
        items: [
          { id: 'p1', qty: 1 },
          { id: 'p2', qty: 1 }
        ],
        total: 33000
      },
      {
        id: 'DOP241115-0016',
        dateLabel: '15/11/2026 • 18:12',
        isoDate: '2026-11-15',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 15/11/2026',
        items: [
          { id: 'p3', qty: 1 },
          { id: 'p1', qty: 2 }
        ],
        total: 75000
      },
      {
        id: 'DOP241112-0014',
        dateLabel: '12/11/2026 • 12:05',
        isoDate: '2026-11-12',
        statusKey: 'shipping',
        status: 'Đang giao',
        statusNote: 'Dự kiến: 12/11/2026 (13:30)',
        items: [
          { id: 'p7', qty: 1 },
          { id: 'p4', qty: 2 }
        ],
        total: 43000
      },
      {
        id: 'DOP241109-0011',
        dateLabel: '09/11/2026 • 15:40',
        isoDate: '2026-11-09',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 09/11/2026',
        items: [
          { id: 'p2', qty: 3 },
          { id: 'p5', qty: 2 }
        ],
        total: 70000
      },
      {
        id: 'DOP241106-0009',
        dateLabel: '06/11/2026 • 08:50',
        isoDate: '2026-11-06',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 06/11/2026',
        items: [
          { id: 'p1', qty: 3 },
          { id: 'p4', qty: 2 }
        ],
        total: 59000
      },
      {
        id: 'DOP241104-0007',
        dateLabel: '04/11/2026 • 17:15',
        isoDate: '2026-11-04',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 04/11/2026',
        items: [
          { id: 'p6', qty: 1 },
          { id: 'p2', qty: 2 }
        ],
        total: 60000
      },
      {
        id: 'DOP241102-0005',
        dateLabel: '02/11/2026 • 11:28',
        isoDate: '2026-11-02',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 02/11/2026',
        items: [
          { id: 'p8', qty: 1 },
          { id: 'p4', qty: 1 }
        ],
        total: 56000
      },
      {
        id: 'DOP241101-0002',
        dateLabel: '01/11/2026 • 19:45',
        isoDate: '2026-11-01',
        statusKey: 'delivered',
        status: 'Đã giao',
        statusNote: 'Đã nhận hàng: 01/11/2026',
        items: [
          { id: 'p1', qty: 2 },
          { id: 'p5', qty: 2 }
        ],
        total: 46000
      }
    ] satisfies Order[]
