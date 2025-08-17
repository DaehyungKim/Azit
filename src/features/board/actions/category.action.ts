'use server'

import { db } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { categorySchema } from '../validators/category.validator'
import { ActionState } from '@/shared/type'


export const createCategory = async(
    _: ActionState,
    formData: FormData
): Promise<ActionState> => {

    const result = categorySchema.safeParse({
        name: formData.get('name')
    })

    if (!result.success) {
        return { error: result.error.issues[0].message }
    }

    const { name } = result.data

    

    try {
        const existingCategory = await db.category.findUnique({
            where: { name },
        })
        if (existingCategory) {
            return { error: '이미 존재하는 카테고리입니다.' }
        }
        await db.category.create({
            data: { name }
        })
    } catch (error) {
        return { error: '데이터베이스 오류: 생성에 실패했습니다.'}
    }

    revalidatePath('/admin')
    redirect('/admin')
}

export const getCategories = async() => {
    try {
        const categories = await db.category.findMany({ orderBy: {name: 'asc'} })
        return categories
    } catch {
        return [];
    }
}