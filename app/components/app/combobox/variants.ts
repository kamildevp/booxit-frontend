import { cva } from 'class-variance-authority'

export type ComboboxVariants = {
  size: 'default' | 'lg'
}

export const textVariants = cva(
  '',
  {
    variants: {
      size: {
        default: 'text-sm',
        lg: 'text-base',
      } satisfies Record<ComboboxVariants['size'], string>,
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

export const iconVariants = cva(
  '',
  {
    variants: {
      size: {
        default: 'min-w-6 min-h-6',
        lg: 'min-w-7 min-h-7',
      } satisfies Record<ComboboxVariants['size'], string>,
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
      } satisfies Record<ComboboxVariants['size'], string>,
    },
    defaultVariants: {
      size: 'default',
    },
  },
)
