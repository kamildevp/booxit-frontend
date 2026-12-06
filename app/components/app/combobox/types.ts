export type DefaultItemKey = 'id'
export type Item<Key extends string> = { [K in Key]: string | number } | string
