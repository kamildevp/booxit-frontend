import { cva } from "class-variance-authority"

export type ComboboxVariants = {
  size: 'default' | 'lg'
}

export const iconVariants = cva(
  'shrink-0 opacity-50',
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

export const inputVariants = cva(
  "placeholder:text-muted-foreground flex w-full min-w-0 rounded-md bg-transparent py-1 outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        default: "h-9 text-sm",
        lg: "h-10 text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
)