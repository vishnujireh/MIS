/**
 * Fee information. Do not invent amounts. While `rows` is empty the page shows a
 * "Contact the school for fee details" message instead of a table.
 * Example row: { cls: 'Class 1–5', admission: '₹ 0,000', tuition: '₹ 0,000 / month', other: '₹ 0,000 / year' }
 */
export const fees = {
  session: null as string | null, // e.g. '2026–27'
  rows: [] as Array<{ cls: string; admission: string; tuition: string; other: string }>,
  paymentFrequency: null as string | null, // e.g. 'Quarterly'
  paymentInstructions: [] as string[],
  notes: [] as string[],
  pdf: null as string | null, // e.g. '/documents/fee-structure-2026-27.pdf'
}
