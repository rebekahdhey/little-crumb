type OrderCardProps = {
  customer: string
  treat: string
  quantity: number
  pickupDate: string
  onEdit: () => void
  onDelete: () => void
}

function OrderCard({ customer, treat, quantity, pickupDate, onEdit, onDelete }: OrderCardProps) {
  return (
    <article className="rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-stone-200">
      <h2 className="text-lg font-semibold text-stone-900">{treat}</h2>
      <p className="mt-1 text-sm text-stone-500">
        {quantity} pcs for {customer}
      </p>
      <p className="mt-4 text-sm font-medium text-amber-700">Pickup: {pickupDate}</p>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={onEdit}
          className="rounded-full px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="rounded-full px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </article>
  )
}

export default OrderCard