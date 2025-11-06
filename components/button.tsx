import React from 'react'

const styles = {
    primary: {
        borderWidth: 'border-2',
        borderColor: 'border-slate-900',
        borderRadius: 'rounded-lg',
        bgColor: 'bg-white',
    },
    secondary: {    
        borderWidth: 'border-0',
        borderColor: 'border-transparent',
        borderRadius: 'rounded-lg',
        bgColor: 'bg-blue-600',
    },
    borderWidth: {
        primary: 'border-2',
        secondary: 'border-0',
        tertiary: 'border-0',
    },
    borderColor: {
        primary: 'border-slate-900',
        secondary: 'border-transparent',
        tertiary:  'border-transparent',
    },
    borderRadius: {
        primary: 'rounded-lg',
        secondary: 'rounded-lg',
        tertiary: 'rounded-lg',
    },
    bgColor: {
        primary: 'bg-white',
        secondary: 'bg-blue-600',
        tertiary: 'bg-transparent',
    }
}

type ButtonProps = {
    variant?: 'primary' | 'secondary' | 'tertiary';
    onClick?: () => void;
    children: React.ReactNode;
}

export const Button = ({ variant = 'primary', children }: ButtonProps) => {
  return (
    <div className={`${styles.bgColor[variant]} ${styles.borderWidth[variant]} ${styles.borderColor[variant]} ${styles.borderRadius[variant]}`}>
      {children}
    </div>
  )
}
