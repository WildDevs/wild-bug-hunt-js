export function slugify(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function uniqueSlug(title, existingSlugs) {
  const base = slugify(title);
  let candidate = base;
  let suffix = 2;

  while (existingSlugs.includes(candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}
