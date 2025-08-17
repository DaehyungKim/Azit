import { getBoards } from "@/features/board/actions/board.action";
import Link from "next/link";

export default async function AdminBoardPage() {
    const boards = await getBoards();

    return (
        <div>
            <div>
                {boards.map((board) => (
                    <div key={board.id}>{board.name}</div>
                ))}
            </div>
            <div>
                <Link href="/admin/board/create">게시판 생성</Link>
            </div>
        </div>
    )
}