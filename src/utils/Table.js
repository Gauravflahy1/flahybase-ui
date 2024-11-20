"use client";
import { useTable, usePagination } from "react-table";
import { useMemo } from "react";
import { useTranslations } from "next-intl";

export default function TableComponent({
    columns,
    data,
    searchTerm,
    pageSize = 5, // Default page size
    showPagination = true, // Prop to conditionally show pagination
    onPageSizeChange, // Handler to notify parent of page size change
    onPageChange, // Handler to notify parent of page change
}) {

    const t = useTranslations('TableComponent')
    // Apply search filter
    const filteredData = useMemo(() => {
        if (!searchTerm) return data;
        return data.filter((item) =>
            Object.values(item).some((val) =>
                String(val).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [data, searchTerm]);

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        page, // Current page rows
        rows, // All rows (used if pagination is disabled)
        prepareRow,
        canPreviousPage,
        canNextPage,
        pageOptions,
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

    // Pass the page size and page index changes to the parent
    const handlePageSizeChange = (size) => {
        setPageSize(size);
        if (onPageSizeChange) onPageSizeChange(size); // Notify parent
    };

    const handlePageChange = (newPageIndex) => {
        gotoPage(newPageIndex);
        if (onPageChange) onPageChange(newPageIndex); // Notify parent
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
                            className="bg-gray-100"
                        >
                            {headerGroup.headers.map((column) => (
                                <th
                                    {...column.getHeaderProps()}
                                    key={column.id}
                                    className="p-2"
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
                            <tr
                                {...row.getRowProps()}
                                key={row.id}
                                className="border-t"
                            >
                                {row.cells.map((cell) => (
                                    <td
                                        {...cell.getCellProps()}
                                        key={cell.column.id}
                                        className="p-2 text-black font-medium"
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
                <div className="text-black">
                    {/* Pagination Controls */}
                    <div className="flex justify-end items-center mt-4">
                        {/* Previous Page Button */}
                        <button
                            onClick={previousPage}
                            disabled={!canPreviousPage}
                            className="px-3 py-2 border rounded disabled:opacity-50"
                        >
                            {"<"}
                        </button>

                        {/* Numeric Pagination Buttons */}
                        <div className="flex space-x-1 mx-4">
                            {pageOptions.map((pageNumber) => (
                                <button
                                    key={pageNumber}
                                    onClick={() => handlePageChange(pageNumber)}
                                    className={`px-4 py-2 border rounded ${pageIndex === pageNumber
                                        ? "bg-green-600 text-white"
                                        : "bg-white text-gray-700"
                                        }`}
                                >
                                    {pageNumber + 1}
                                </button>
                            ))}
                        </div>

                        {/* Next Page Button */}
                        <button
                            onClick={nextPage}
                            disabled={!canNextPage}
                            className="px-3 py-2 border rounded disabled:opacity-50"
                        >
                            {">"}
                        </button>
                    </div>

                    {/* Entries per page */}
                    <div className="mt-2 flex justify-end">
                        <label>
                        {t('show')}{" "}
                            <select
                                value={pageSize}
                                onChange={(e) => {
                                    handlePageSizeChange(Number(e.target.value))
                                    setPageSize(Number(e.target.value))

                                }}
                                className="border rounded p-1"
                            >
                                {[5, 10, 20].map((size) => (
                                    <option key={size} value={size}>
                                        {size}
                                    </option>
                                ))}
                            </select>
                            {" "}{t('entries')}
                        </label>
                    </div>
                </div>
            )}
        </>
    );
}
