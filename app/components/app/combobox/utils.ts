import type { ItemKey, ItemLabel } from './types'

export function getItemKey<K extends string>(item: ItemKey<K>, key?: K): string | number {
  if (typeof item === 'string') {
    return item
  }

  return item[key ?? 'id' as K]
}

export function getItemLabel<L extends string>(item?: ItemLabel<L> | null, label?: L): string {
  if (!item || typeof item === 'string') {
    return item ?? ''
  }

  return String(item[label ?? 'name' as L])
}
