// app.mjs

import createProductCard from "./ProductCard.mjs";
import { formatCurrency } from "./formatter.mjs";

const product = {
  name: "MacBook Pro",
  price: 149999,
  releasedAt: "2025-01-15"
};

const output = createProductCard(product);
console.log(output);

// proving named import works
console.log("Formatted price only:", formatCurrency(product.price));
