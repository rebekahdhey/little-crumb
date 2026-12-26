import { useState, type SubmitEvent } from 'react'
import type { Order } from '../types'

type OrderFormProps = {
  editingOrder?: Order | null
  onAdd: (order: Order) => void
}

const inputStyle =
  'rounded-xl bg-stone-100 px-4 py-2.5 text-stone-900 outline-none focus:ring-2 focus:ring-amber-500'

function OrderForm({ editingOrder, onAdd }: OrderFormProps) {
  const [customer, setCustomer] = useState(editingOrder?.customer ?? '')
  const [treat, setTreat] = useState(editingOrder?.treat ?? '')
  const [quantity, setQuantity] = useState(String(editingOrder?.quantity ?? 1))
  const [pickupDate, setPickupDate] = useState(editingOrder?.pickupDate ?? '')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    onAdd({
      id: editingOrder?.id ?? crypto.randomUUID(),
      customer,
      treat,
      quantity: Number(quantity),
      pickupDate,
    })

    setCustomer('')
    setTreat('')
    setQuantity('1')
    setPickupDate('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 grid max-w-md gap-3 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200"
    >
      <input className={inputStyle} aria-label="Customer name" placeholder="Customer name"
        value={customer} onChange={(e) => setCustomer(e.target.value)} required />
      <input className={inputStyle} aria-label="Treat" placeholder="Treat"
        value={treat} onChange={(e) => setTreat(e.target.value)} required />
      <input className={inputStyle} aria-label="Quantity" type="number" min={1}
        value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
      <input className={inputStyle} aria-label="Pickup date" type="date"
        value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} required />
      <button
        type="submit"
        className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-stone-700 active:scale-95"
      >
        {editingOrder ? 'Save changes' : 'Add order'}
      </button>
    </form>
  )
}

export default OrderForm