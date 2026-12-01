export function moveCollectionItem<T>(items: T[], index: number, direction: number): T[] {
  const target = index + direction;
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(index, 1) as [T];
  next.splice(target, 0, item);
  return next;
}

export function replaceCollectionItem<T>(items: T[], index: number, item: T): T[] {
  return items.map((old, i) => i === index ? item : old);
}

export function visibleCollectionItems<T extends { visible?: boolean }>(items: T[] = []): T[] {
  return items.filter((item) => item.visible !== false);
}