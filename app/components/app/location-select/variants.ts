import { cva } from 'class-variance-authority'
import type { ComboboxVariants } from '../combobox/variants'

export const containerVariants = cva(
  'flex items-center md:items-stretch gap-1 bg-input/30 border rounded-full has-focus:border-primary',
  {
    variants: {
      size: {
        default: 'h-10',
        lg: 'h-11 md:h-12',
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
        default: 'min-w-5 min-h-5',
        lg: 'min-w-6 min-h-6',
      } satisfies Record<ComboboxVariants['size'], string>,
    },
    defaultVariants: {
      size: 'default',
    },
  },
)
