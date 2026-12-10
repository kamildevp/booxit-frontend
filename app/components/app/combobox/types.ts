export type DefaultItemKey = 'id'
export type DefaultItemLabel = 'name'
export type ItemKey<Key extends string> = { [K in Key]: string | number } | string
export type ItemLabel<Key extends string> = { [K in Key]: string | number } | string
export type Item<Key extends string, Label extends string> =  ItemKey<Key> & ItemLabel<Label> | string
