import { getCategories } from "@/features/board";
import Link from "next/link";

export default async function AdminCategoriesPage() {
    const categories = await getCategories();

    return (
        <div>
            <div>
                {categories.map((category) => (
                    <div key={category.id}>{category.name}</div>
                ))}
            </div>
            <div>
                <Link href="/admin/category/create">카테고리 생성</Link>
            </div>
        </div>
    )
}