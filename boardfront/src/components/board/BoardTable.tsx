import {useEffect, useState} from "react";
import axios from "axios";
import InsertButton from "../common/InsertButton.tsx";
import {useNavigate} from "react-router-dom";
import DeleteButton from "../common/DeleteButton.tsx";

function BoardTable(){

    const navigate = useNavigate();
    const [boardList, setBoardList] = useState<Board[]>([]);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);

    const handleAddClick = () => {
        navigate("/editBoard");
    };

    const handleDeleteClick = async () => {
        if (selectedIds.length === 0) {
            alert("삭제할 항목을 선택하세요.");
            return;
        }
        try {
            await axios.post("http://localhost:8080/boardDelete", selectedIds);
            alert("삭제되었습니다.");
            axiosBoardList();
            setSelectedIds([]);
        } catch (e) {
            alert("삭제 실패!");
            console.error(e);
        }
    };

    const handleRowClick = (id: number) => {
        navigate("/editBoard?id=" + id);
    };

    interface Board {
        id: number;
        title: string;
        userId: string;
        createDt: string;
    }

    const axiosBoardList = async () => {
        try {
            const response = await axios.get('http://localhost:8080/boardList');
            setBoardList(response.data);
        } catch (e) {
            console.log(e)
        }
    };

    useEffect(() => {
        axiosBoardList();
    }, []);

    return(
        <>
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" className="px-6 py-4" >
                                <input id="default-checkbox" type="checkbox" value=""
                                       className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"/>
                        </th>
                        <th scope="col" className="px-6 py-4">
                            번호
                        </th>
                        <th scope="col" className="px-6 py-4">
                            제목
                        </th>
                        <th scope="col" className="px-6 py-4">
                            작성자
                        </th>
                        <th scope="col" className="px-6 py-4">
                            작성일시
                        </th>
                    </tr>
                    </thead>
                    <tbody>
                    {boardList.map((board, idx) => (
                        <tr
                            key={board.id}
                            className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                            onClick={() => handleRowClick(board.id)}
                        >
                            <td className="px-6 py-4"  onClick={(e) => e.stopPropagation()}>
                                <input
                                    type="checkbox"
                                    onChange={(e) => {
                                        const checked = e.target.checked;
                                        const id = board.id;

                                        if (checked) {
                                            setSelectedIds(prev => [...prev, id]);
                                        } else {
                                            setSelectedIds(prev => prev.filter(item => item !== id));
                                        }
                                    }}
                                    checked={selectedIds.includes(board.id)}
                                />
                            </td>
                            <th
                                scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                            >
                                {idx + 1}
                            </th>
                            <td className="px-6 py-4">{board.title}</td>
                            <td className="px-6 py-4">{board.userId}</td>
                            <td className="px-6 py-4">{board.createDt}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 text-right">
                <InsertButton onClick={handleAddClick} btnNm="등록" />
                <DeleteButton onClick={handleDeleteClick} btnNm="삭제" />
            </div>
        </>
    )
}
export default BoardTable