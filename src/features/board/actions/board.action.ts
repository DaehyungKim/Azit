'use server'

import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { boardSchema } from "../validators/board.validator"
import { ActionState } from "@/shared/type"

export const createBoard = async (
    _: ActionState,
    formData: FormData
): Promise<ActionState> => {

    const result = boardSchema.safeParse({
        categoryId: formData.get('categoryId'),
        name: formData.get('name'),
    })

    if (!result.success) {
        return { error: result.error.issues[0].message }
    }

    const { categoryId, name } = result.data

    try {
        const existingBoard = await db.board.findUnique({
            where: {
                categoryId_name: {
                    categoryId: categoryId,
                    name: name,
                }
            }
        })

        if (existingBoard) {
            return { error: '이미 존재하는 게시판입니다.'}
        }

        await db.board.create({
            data: {name, categoryId}
        })
    } catch (error) {
        return { error: '데이터베이스 오류: 생성에 실패했습니다.'}
    }

    revalidatePath('/admin')
    redirect('/admin')

}

export const getBoards = async () => {
    try {
        const boards = await db.board.findMany( {orderBy: {name: 'asc'}} )
        return boards
    } catch(error) {
        return []
    }
}



