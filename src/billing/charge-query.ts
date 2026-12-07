export interface ParameterizedQuery {
  sql: string;
  params: unknown[];
}

export function chargesForCustomer(customerId: string): ParameterizedQuery {
  return {
    sql: "SELECT * FROM charges WHERE customer_id = $1 ORDER BY created_at DESC",
    params: [customerId],
  };
}

export function searchCharges(term: string): ParameterizedQuery {
  return {
    sql: "SELECT * FROM charges WHERE description LIKE $1",
    params: [`%${term}%`],
  };
}
