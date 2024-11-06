
"use client";
import { useTable, usePagination } from "react-table";

export default function TableComponent({
    columns,
    data,
    rowCount,
    searchTerm,
    onPageChange,
    pageIndex,
}) {
    const filteredData = data.filter((item) =>
        Object.values(item).some((val) =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow,
        pageOptions,
        gotoPage,
    } = useTable(
        {
            columns,
            data: filteredData,
            initialState: { pageIndex },
            manualPagination: true,
            pageCount: Math.ceil(filteredData.length / rowCount),
        },
        usePagination
    );

    return (
        <>
            <table {...getTableProps()} className='w-full text-left'>
                <thead>
                    {headerGroups.map((headerGroup) => (
                        <tr {...headerGroup.getHeaderGroupProps()} className='bg-gray-100' key={headerGroup.id}>
                            {headerGroup.headers.map((column) => (
                                <th {...column.getHeaderProps()} className='p-2' key={column.id}>
                                    {column.render("Header")}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody {...getTableBodyProps()}>
                    {rows.map((row) => {
                        prepareRow(row);
                        return (
                            <tr {...row.getRowProps()} className='border-t' key={row.id}>
                                {row.cells.map((cell) => (
                                    <td {...cell.getCellProps()} className='p-2' key={cell.column.id}>
                                        {cell.render("Cell")}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            <div className='flex items-center justify-between mt-4'>
                <div className='flex space-x-2'>
                    {pageOptions.map((page) => (
                        <button
                            key={page}
                            onClick={() => {
                                gotoPage(page);
                                onPageChange(page);
                            }}
                            className={`border rounded p-1 ${pageIndex === page ? "bg-blue-500 text-white" : "bg-white text-blue-500"
                                }`}>
                            {page + 1}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
