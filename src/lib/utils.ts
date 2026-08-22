export function encodeSrc(src: string) {
  return encodeURI(src);
}

export function formatPrice(price: string) {
  if (price === "MRP" || price.includes("Pint") || price.includes("Glass") || price.includes("Bucket")) {
    return price;
  }
  if (price.includes("–") || price.includes("-") || price.includes("/")) {
    return `₹${price}`;
  }
  return `₹${price}`;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
