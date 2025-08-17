import Link from "next/link"

export const Header = () => {
    return (
        <div className="flex flex-col p-10 gap-10">
            <div>
                아지트 로고
            </div>
            <div className="flex gap-10">
                <Link href="/">홈</Link>
                <Link href="/admin/category">카테고리 목록</Link>
                <Link href="/admin/board">게시판 목록</Link>
            </div>
        </div>
    )
}