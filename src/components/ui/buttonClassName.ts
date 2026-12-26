export type ButtonVariant =
  'default' | 'dark' | 'outline' | 'outline-dark' | 'secondary' | 'ghost' | 'link'
export type ButtonSize = 'default' | 'sm' | 'lg' | 'xl' | 'icon' | 'full'

export type StyleProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export const buttonClassName = ({ variant = 'default', size = 'default', className }: StyleProps) =>
  ['button', `button--${variant}`, `button--size-${size}`, className].filter(Boolean).join(' ')
