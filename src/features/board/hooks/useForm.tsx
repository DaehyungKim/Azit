import { useState, type ChangeEvent } from "react"

export function useForm<T>(initialValues: T) {
    const [formData, setFormData] = useState<T>(initialValues)
    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        const isCheckbox = type === 'checkbox';
        const finalValue = isCheckbox ? (e.target as HTMLInputElement).checked : value;

        
        setFormData((prev) => ({
            ...prev,
            [name]: finalValue,
        }))
    }
    
    const setFieldValue = (name: keyof T, value: any) => {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }))
        }

    return {
        formData,
        handleInputChange,
        setFieldValue
    }
}