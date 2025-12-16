import { Budget } from "@/types/Budget";

export function calcValues(budget: Budget) {
  const subtotal =
    budget.items?.reduce(
      (total, item) => (total += item.qty * item.price),
      0
    ) || 0;

  const discount = subtotal * (budget.discountPct / 100);

  const total = subtotal - discount;

  return { subtotal, discount, total };
}
