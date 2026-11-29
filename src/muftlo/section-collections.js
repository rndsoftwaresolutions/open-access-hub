export function moveCollectionItem(items, index, direction) {
  const target = index + direction;
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) return items;
  const next = [...items];
  const item = next.splice(index, 1)[0];
  next.splice(target, 0, item);
  return next;
}

export function replaceCollectionItem(items, index, item) {
  return items.map((old, i) => i === index ? item : old);
}

export function visibleCollectionItems(items = []) {
  return items.filter((item) => item.visible !== false);
}