'use client'

import { useFormStatus } from "react-dom"
import { useActionState, useState, type ChangeEvent } from "react"
import { createBoard } from "../actions/board.action"
import { ActionState } from "@/shared/type"
import { SubmitButton } from "@/shared/components/SubmitButton"
import type { Category } from '@/generated/prisma'
import { useForm } from "../hooks/useForm"
import { Panel } from "@/shared/components/Panel"
import { Select } from "@/shared/components/Select"

const FormContent = ({ state, categories, formData, handleInputChange, setFieldValue}: { 
    state: ActionState; 
    categories: Category[]; 
    formData: { name: string; categoryId: number; }; 
    handleInputChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    setFieldValue: (name: 'name' | 'categoryId', value: string | number) => void;   }) => {

    const { pending } = useFormStatus();

    const selectOptions = categories.map((category) => ({
        value: category.id,
        label: category.name,
    }));

    return (
        <fieldset disabled={pending}>
            <div className="flex items-center mb-2 gap-3">
                <label htmlFor="name" className="text-sm">
                    게시판 이름
                </label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name} 
                    placeholder="예: 소식"
                    className="flex-1 border border-gray-400 px-1 text-sm disabled:bg-slate-50 disabled:text-slate-500"
                    onChange={handleInputChange}
                />
            </div>
            <div className="flex items-center mb-2 gap-3">
                <label htmlFor="categoryId" className="text-sm">
                    카테고리
                </label>
                <Select
                    name="categoryId"
                    options={selectOptions}
                    placeholder="카테고리를 선택하세요"
                    value={formData.categoryId ? String(formData.categoryId) : undefined}
                    className="flex-1 border border-gray-400 px-1 text-sm bg-white disabled:bg-slate-50 disabled:text-slate-500"
                    onValueChange={(value: string) => {
                        setFieldValue('categoryId', Number(value) || 0);
                    }}
                >
                </Select>
            </div>
            {state?.error ? (
                <p className="text-red-600 text-xs">{state.error}</p>
            ) : (
                <p className="invisible text-xs">에러 메시지 자리</p>
            )}


            <SubmitButton pendingText="생성 중...">
                카테고리 생성
            </SubmitButton>
        </fieldset>
    )
}

export const BoardCreateForm = ( { categories }: {categories: Category[]}) => {
    const initialState = { error: null }
    const [state, formAction] = useActionState(createBoard, initialState)

    const { formData, handleInputChange, setFieldValue } = useForm({
        categoryId: 0,
        name: "",
        
    });



    return (
        <Panel title="새 게시판">
            <form action={formAction}>
                <FormContent state={state} categories={categories} formData={formData} handleInputChange={handleInputChange} setFieldValue={setFieldValue} />
            </form>
        </Panel>
    )
}