import { cva } from 'class-variance-authority'

export type SearchBarVariants = {
  size: 'default' | 'lg'
}

export const textVariants = cva(
  '',
  {
    variants: {
      size: {
        default: 'text-sm',
        lg: 'text-base',
      } satisfies Record<SearchBarVariants['size'], string>,
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

export const iconVariants = cva(
  'shrink-0 opacity-50',
  {
    variants: {
      size: {
        default: 'w-5 h-5',
        lg: 'w-6 h-6',
      } satisfies Record<SearchBarVariants['size'], string>,
    },
    defaultVariants: {
      size: 'default',
    },
  },
)


export const searchButtonIconVariants = cva(
  '',
  {
    variants: {
      size: {
        default: 'min-w-5.5 min-h-5.5',
        lg: 'min-w-6.5 min-h-6.5',
      } satisfies Record<SearchBarVariants['size'], string>,
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

export const clearIconVariants = cva(
  '',
  {
    variants: {
      size: {
        default: 'w-5 h-5',
        lg: 'w-6 h-6',
      } satisfies Record<SearchBarVariants['size'], string>,
    },
    defaultVariants: {
      size: 'default',
    },
  },
)
