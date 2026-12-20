// @ts-check
/**
 * Group once, preserving the source's group and item order.
 * @template T, K
 * @param {readonly T[]} items
 * @param {(item: T) => K} key
 * @returns {Map<K, T[]>}
 */
export function groupBy(items, key) {
  /** @type {Map<K, T[]>} */
  const groups = new Map();
  for (const item of items) {
    const id = key(item);
    let group = groups.get(id);
    if (!group) groups.set(id, group = []);
    group.push(item);
  }
  return groups;
}

/**
 * Add the collection's default entry without creating a second content source.
 * @template T
 * @param {T[]} pages
 * @param {string} parameter
 */
export function withDefaultPage(pages, parameter) {
  return pages.length ? [{ ...pages[0], params: { [parameter]: undefined } }, ...pages] : [];
}
