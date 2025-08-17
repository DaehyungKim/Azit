import Link from 'next/link'
import { getCategories, BoardCreateForm } from "@/features/board"

export default async function CreateBoardPage() {
    const categories = await getCategories();

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-168px)]">
                {categories.length === 0 ? (
                    <div className="text-center">
                        <p className="text-sm text-gray-600">게시판을 생성하려면 먼저 카테고리가 있어야 합니다.</p>
                        <Link
                            href="/admin/category/create"
                            className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
                        >
                            카테고리 생성 페이지로 이동
                        </Link>
                    </div>
                ) : (

                    <BoardCreateForm categories={categories} />
                )}
        </div>
    )
}