import type { ComboboxVariants } from './variants'

export type DefaultItemKey = 'id'
export type DefaultItemLabel = 'name'
export type ItemKey<Key extends string> = { [K in Key]: string | number } | string
export type ItemLabel<Key extends string> = { [K in Key]: string | number } | string
export type Item<Key extends string, Label extends string> = ItemKey<Key> & ItemLabel<Label> | string

export interface ComboboxProps<
  K extends string,
  L extends string,
  T extends Item<K, L>,
> {
  items: T[]
  itemKey?: K
  itemLabel?: L
  placeholder?: string
  label?: string
  loading?: boolean
  size?: ComboboxVariants['size']
  variant?: ComboboxVariants['variant']
  ignoreFilter?: boolean
  readonly?: boolean
}
