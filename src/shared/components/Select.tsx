'use client'

import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'
import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

type SelectProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Root> & {
    options: {
        value: string | number
        label: string
    }[]
    placeholder?: string
    className?: string
}

export const Select = forwardRef<ComponentRef<typeof SelectPrimitive.Trigger>, SelectProps>(({ className, options, placeholder, ...props}, ref) => (
    <SelectPrimitive.Root {...props}>
        <SelectPrimitive.Trigger
            ref={ref}
            className={cn(`flex h-6 w-full items-center justify-between border 3
                        border-gray-300 bg-white text-sm placeholder:text-gray-500 
                        focus:outline-none disabled:cursor-not-allowed disabled:opacity-50`,
                        className,)}
        >
            <SelectPrimitive.Value placeholder={placeholder} />
            <SelectPrimitive.Icon asChild>
                <ChevronDown />
            </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
            <SelectPrimitive.Content
                position="popper"
                sideOffset={0}
                className="relative z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden border bg-white text-gray-900 shadow-md"
            >
                <SelectPrimitive.Viewport className="">
                    {options.map((option) => (
                        <SelectPrimitive.Item
                            key={option.value}
                            value={option.value.toString()}
                            className="relative flex w-full pl-1 h-6 cursor-pointer select-none items-center
                                        text-sm outline-none focus:bg-gray-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 "
                        >
                            <SelectPrimitive.ItemText >{option.label}</SelectPrimitive.ItemText>
                        </SelectPrimitive.Item>
                    ))}
                </SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
))
Select.displayName = 'Select'