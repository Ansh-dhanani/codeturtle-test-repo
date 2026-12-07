export function chargesForCustomer(customerId: string): string {
  return "SELECT * FROM charges WHERE customer_id = '" + customerId + "' ORDER BY created_at DESC";
}

export function searchCharges(term: string): string {
  return "SELECT * FROM charges WHERE description LIKE '%" + term + "%'";
}
