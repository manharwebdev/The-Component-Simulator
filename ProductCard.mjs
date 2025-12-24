// ProductCard.mjs

import { formatCurrency, formatDate } from "./formatter.mjs";

function createProductCard({ name, price, releasedAt }) {
  return `Product: ${name} | Price: ${formatCurrency(price)} | Released: ${formatDate(releasedAt)}`;
}

export default createProductCard;
