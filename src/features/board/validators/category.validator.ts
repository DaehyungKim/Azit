import { z } from 'zod'

export const categorySchema = z.object({
    name: z.string().min(2, {message: '카테고리 이름은 2글자 이상이여야 합니다'})
})

export type Payload = z.infer<typeof categorySchema>