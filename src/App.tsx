import { useState } from 'react'
import OrderCard from './components/OrderCard'
import OrderForm from './components/OrderForm'
import type { Order } from './types'

const initialOrders: Order[] = [
  { id: '1', customer: 'Mia', treat: 'Strawberry Cupcakes', quantity: 6, pickupDate: '2026-12-28' },
  { id: '2', customer: 'Leo', treat: 'Butter Croissants', quantity: 4, pickupDate: '2026-12-29' },
  { id: '3', customer: 'Ana', treat: 'Ube Cheese Pandesal', quantity: 12, pickupDate: '2026-12-30' },
]

function App() {
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)

  function saveOrder(order: Order) {
    if (editingOrder) {
      setOrders(orders.map((o) => (o.id === order.id ? order : o)))
    } else {
      setOrders([...orders, order])
    }
    setEditingOrder(null)
  }

  function deleteOrder(id: string) {
    setOrders(orders.filter((order) => order.id !== id))
    if (editingOrder?.id === id) setEditingOrder(null)
  }

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-16 text-center">
      <h1 className="text-4xl font-semibold tracking-tight text-stone-900">Little Crumb</h1>
      <p className="mt-2 text-stone-500">Freshly baked orders, all in one place.</p>

      <OrderForm
        key={editingOrder?.id ?? 'new'}
        editingOrder={editingOrder}
        onAdd={saveOrder}
      />

      <div className="mx-auto mt-10 grid max-w-md gap-4">
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            customer={order.customer}
            treat={order.treat}
            quantity={order.quantity}
            pickupDate={order.pickupDate}
            onEdit={() => setEditingOrder(order)}
            onDelete={() => deleteOrder(order.id)}
          />
        ))}
      </div>
    </main>
  )
}

export default App