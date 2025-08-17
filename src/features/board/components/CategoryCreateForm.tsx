'use client'

import { useFormStatus } from 'react-dom'
import { useActionState, type ChangeEvent } from 'react'
import { createCategory} from '../actions/category.action'
import { ActionState } from '@/shared/type'
import { SubmitButton } from '@/shared/components/SubmitButton'
import { useForm } from "../hooks/useForm"
import { Panel } from '@/shared/components/Panel'




const FormContent = ({ state, formData, handleInputChange}: { 
    state: ActionState
    formData: { name: string }; 
    handleInputChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void }) => {

    const { pending } = useFormStatus();

    return (
        <fieldset disabled={pending}>
            <div className="flex items-center mb-2 gap-3">
                <label htmlFor="name" className="text-sm ">
                    카테고리 이름
                </label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="예: 스포츠"
                    value={formData.name}
                    className="flex-1 border border-gray-400 px-1 text-sm disabled:bg-slate-50 disabled:text-slate-500"
                    onChange={handleInputChange}
                />
            </div>
            {state?.error ? (
                <p className="text-red-600 text-xs">{state.error}</p>
            ) : (
                <p className="invisible text-xs">에러 메시지 자리</p>
            )}

            <div className="flex justify-center">
                <SubmitButton pendingText="생성 중...">
                    카테고리 생성
                </SubmitButton>
            </div>
            
        </fieldset>
    )
}

export const CategoryCreateForm = () => {
    const initialState = { error: null }
    const [state, formAction] = useActionState(createCategory, initialState)
    const { formData, handleInputChange } = useForm({
        name: "",
    });
    

    return (
        <Panel title="새 카테고리">
            <form action={formAction}>
                
                <FormContent state={state} formData={formData} handleInputChange={handleInputChange} />
            </form>
        </Panel>
    )
}