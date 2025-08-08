import { ReactNode } from 'react'
import clsx from 'clsx'

interface CardProps {
  children: ReactNode
  title?: string | ReactNode
  size?: 'sm' | 'md' | 'lg'
  shadow?: 'none' | 'sm' | 'md' | 'lg'
  className?: string
}

export default function Card({ 
  children, 
  title,
  size = 'md',
  shadow = 'sm',
  className,
  ...props 
}: CardProps) {
  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }

  const shadowClasses = {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg'
  }

  return (
    <div
      className={clsx(
        'bg-white border border-gray-200 rounded-lg',
        sizeClasses[size],
        shadowClasses[shadow],
        className
      )}
      {...props}
    >
      {title && (
        <div className="mb-4 pb-4 border-b border-gray-200">
          {typeof title === 'string' ? (
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          ) : (
            title
          )}
        </div>
      )}
      {children}
    </div>
  )
} 