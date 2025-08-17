import { useFormStatus } from 'react-dom'
import { type ComponentPropsWithoutRef } from 'react'


type SubmitButtonProps = ComponentPropsWithoutRef<'button'> & {
    pendingText?: string
}

export const SubmitButton = ({
    children,
    pendingText ='처리중',
    className,
    ...props
}: SubmitButtonProps) => {
    const { pending } = useFormStatus();
    const baseStyles = `bg-gray-300 border-2 border-solid border-t-white border-l-white border-r-gray-500 border-b-gray-500 px-4 py-1 text-sm active:border-t-gray-500 active:border-l-gray-500 active:border-r-white active:border-b-white focus:outline-none disabled:bg-slate-400 disabled:cursor-not-allowed ${className}`
    

    return (
        <button {...props} type="submit" disabled={pending || props.disabled} className={`${baseStyles} ${className || ''}`}>
            {pending ? pendingText : children}
        </button>
    )
}