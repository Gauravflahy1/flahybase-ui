"use client";
import { useTable, usePagination } from "react-table";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { pageSizeOptions } from "./constants";

export default function TableComponent({
    columns,
    data,
    searchTerm,
    pageSize = 5, // Default page size
    showPagination = true, // Prop to conditionally show pagination
    onPageSizeChange, // Handler to notify parent of page size change
    onPageChange, // Handler to notify parent of page change
    totalRecords, // Total number of records passed from the parent
}) {
    const t = useTranslations('TableComponent');
    const [currentPage, setCurrentPage] = useState(0);
    const [currentPageSize, setCurrentPageSize] = useState(pageSize);

    // Apply search filter
    const filteredData = useMemo(() => {
        if (!searchTerm) return data;
        return data.filter((item) =>
            Object.values(item).some((val) =>
                String(val).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [data, searchTerm]);

    // Paginate filtered data
    const paginatedData = useMemo(() => {
        const start = currentPage * currentPageSize;
        const end = start + currentPageSize;
        return filteredData.slice(start, end);
    }, [filteredData, currentPage, currentPageSize]);

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        page, // Current page rows
        rows, // All rows (used if pagination is disabled)
        prepareRow,
        canPreviousPage,
        canNextPage,
        gotoPage,
        nextPage,
        previousPage,
        setPageSize,
        state: { pageIndex },
    } = useTable(
        {
            columns,
            data: filteredData,
            initialState: { pageIndex: 0, pageSize }, // Default page index and page size
        },
        usePagination
    );
    // Calculate total pages based on total records
    const totalPages = Math.ceil(totalRecords / pageSize);

    // Generate an array of page numbers
    const pageNumbers = Array.from({ length: totalPages }, (_, i) => i);

    const handlePageSizeChange = (size) => {
        setPageSize(size);
        if (onPageSizeChange) onPageSizeChange(size); // Notify parent
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 0 && newPage < totalPages) {
            setCurrentPage(newPage);
        }
        onPageChange(newPage)
    };

    const tableRows = showPagination ? page : rows;

    return (
        <>
            <table {...getTableProps()} className="w-full text-left border">
                <thead>
                    {headerGroups.map((headerGroup) => (
                        <tr
                            {...headerGroup.getHeaderGroupProps()}
                            key={headerGroup.id}
                            className="bg-[#F9FAFC] h-12"
                        >
                            {headerGroup.headers.map((column) => (
                                <th
                                    {...column.getHeaderProps()}
                                    key={column.id}
                                    className="p-2 font-medium text-[14px] leading-[17.07px] text-[#4B5564]"
                                >
                                    {column.render("Header")}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody {...getTableBodyProps()}>
                    {tableRows.map((row) => {
                        prepareRow(row);
                        return (
                            <tr {...row.getRowProps()} key={row.id} className="border-t h-12">
                                {row.cells.map((cell) => (
                                    <td
                                        {...cell.getCellProps()}
                                        key={cell.column.id}
                                        className="font-medium p-2 text-[14px]"
                                    >
                                        {cell.render("Cell")}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {showPagination && (
                <>
                    {/* Pagination Controls */}
                    <div className="flex justify-end items-center mt-4 gap-2">
                        {/* Previous Page Button */}
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 0}
                            className="px-3 py-2 border rounded disabled:opacity-50"
                            // className="bg-[#EBF0F4] h-10 w-10 px-3 py-2 border rounded disabled:opacity-50"
                        >
                            {"<"}
                        </button>

                        {/* Numeric Pagination Buttons */}
                        {/* className="flex gap-2 h-10" */}
                        <div className="flex space-x-2">
                            {Array.from({ length: totalPages }, (_, pageNumber) => (
                                <button
                                    key={pageNumber}
                                    onClick={() => handlePageChange(pageNumber)}
                                    className={`px-3 py-2 border rounded ${currentPage === pageNumber ? "bg-green-600 text-white" : "bg-white text-gray-700"
                                        }`}
                                >
                                    {pageNumber + 1}
                                </button>
                            ))}
                        </div>
                        {/* Next Page Button */}
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages - 1}
                            className="px-3 py-2 border rounded disabled:opacity-50"
                            // className="bg-[#EBF0F4] h-10 w-10 px-3 py-2 border rounded disabled:opacity-50"
                        >
                            {">"}
                        </button>
                    </div>

                    {/* Entries per page */}
                    <div className="mt-4 flex justify-end">
                        <label>
                            {t('show')}{" "}
                            <select
                                value={pageSize}
                                onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                                className="border rounded p-1"
                            >
                                {pageSizeOptions.map((size) => (
                                    <option key={size} value={size}>
                                        {size}
                                    </option>
                                ))}
                            </select>
                            {" "}{t('entries')}
                        </label>
                    </div>
                </>
            )}
        </>
    );
}
