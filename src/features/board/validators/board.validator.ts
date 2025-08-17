import { z } from 'zod'

export const boardSchema = z.object({
    name: z.string().min(2, { message: '게시판 이름은 2글자 이상이여야 합니다.' }),
    categoryId: z.coerce.number().positive({ message: '카테고리를 선택해주세요' })
})

export type Payload = z.infer<typeof boardSchema>