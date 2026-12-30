import { cva } from 'class-variance-authority'

export type ComboboxVariants = {
  size: 'default' | 'lg'
  variant: 'default' | 'ghost'
}

export const containerVariants = cva(
  'flex items-center gap-1 px-2 rounded-full',
  {
    variants: {
      variant: {
        default: 'bg-input/30 border has-focus-visible:border-primary',
        ghost: '',
      } satisfies Record<ComboboxVariants['variant'], string>,
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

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

export const chevronIconVariants = cva(
  'shrink-0 text-muted-foreground opacity-50',
  {
    variants: {
      size: {
        default: 'w-4 h-4',
        lg: 'w-5 h-5',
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
