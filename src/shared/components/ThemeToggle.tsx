'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'


export const ThemeToggle = () => {
    
    const { theme, setTheme } = useTheme()
   

    

    return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        테마 변경
    </button>
    )
    
}