type Invoice = { id: string; amount: number; status: 'paid' | 'free' }
type Totals = { paid: number; free: number }

function sumByStatus(invoices: Invoice[]): Totals {
  return invoices.reduce<Totals>((totals, invoice) => ({
    ...totals,
    [invoice.status]: totals[invoice.status] + invoice.amount
  }), { paid: 0, free: 0 })
}

const invoices: Invoice[] = [
  { id: '1', amount: 150, status: 'paid' },
  { id: '2', amount: 80, status: 'free' },
  { id: '3', amount: 200, status: 'paid' }
]

console.log(sumByStatus(invoices))

export {}
