export function formatCurrency(priceCents) {
  if (priceCents >= 0) {
    priceCents = priceCents;
  }else {
    priceCents = priceCents * -1
  }
  return((Math.round(priceCents)/100).toFixed(2));
}