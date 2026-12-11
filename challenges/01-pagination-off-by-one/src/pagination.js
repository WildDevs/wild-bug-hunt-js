export function paginate(items, page, pageSize) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Number(pageSize) || 10);
  const start = (safePage - 1) * safeSize;
  const end = start + safeSize - 1;

  return items.slice(start, end);
}
