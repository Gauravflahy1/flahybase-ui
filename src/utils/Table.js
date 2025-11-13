"use client";
import { useTable, usePagination } from "react-table";
import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { pageSizeOptions } from "./constants";
import Image from "next/image";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";

export default function TableComponent({
  columns,
  data = [], //for default empty data
  searchTerm = "",
  pageSize = 5, // Default page size
  showPagination = true, // Prop to conditionally show pagination
  onPageSizeChange, // Handler to notify parent of page size change
  onPageChange, // Handler to notify parent of page change
  totalRecords, // Total number of records passed from the parent
  loading = true,
  pageSizeIndex = 1,
}) {
  const t = useTranslations("TableComponent");
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    setCurrentPage(pageSizeIndex - 1)
  }, [pageSizeIndex])

  // Apply search filter
  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    return data.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm]);

  // Calculate total pages based on total records
  const totalPages = Math.ceil(totalRecords / pageSize);

  // Generate an array of page numbers
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i);

  const handlePageSizeChange = (size) => {
    setCurrentPage(0);
    setPageSize(size);
    if (onPageSizeChange) onPageSizeChange(size); // Notify parent
    onPageChange(0);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
    if (onPageChange) onPageChange(newPage);
  };

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page, // Current page rows
    rows, // All rows (used if pagination is disabled)
    prepareRow,
    setPageSize,
    setPage,
    state: { pageIndex },
  } = useTable(
    {
      columns,
      data: filteredData,
      // initialState: { pageIndex: 0, pageSize }, // Default page index and page size
    },
    usePagination
  );
  const tableRows = showPagination ? page : rows;

  return (
    <div>
      <div className="table-outer">
        <div  className="table-responsive"
    style={{ overflowX: 'auto' }}>
          <table {...getTableProps()} className="w-full text-left border">
            <thead>
              {headerGroups.map((headerGroup, index) => (
                <tr
                  {...headerGroup.getHeaderGroupProps()}
                  key={`header-${headerGroup.id}`}
                  className="bg-[#F9FAFC] h-12"
                >
                  {headerGroup.headers.map((column) => (
                    <th
                      {...column.getHeaderProps()}
                      key={`column-${column.id}`}
                      className={`p-2 font-medium text-[14px] leading-[17.07px] text-[#4B5564] whitespace-nowrap`}
                    >
                      {column.render("Header")}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody {...getTableBodyProps()}>
              {filteredData.length == 0 ? (
                <tr className="border-t h-12">
                  <td
                    colSpan={columns.length}
                    className="font-medium p-2 text-[14px] text-center"
                  >
                    {loading ? (
                      <CircularProgressLoader color="green" />
                    ) : (
                      t("noDataFound")
                    )}
                  </td>
                </tr>
              ) : (
                <>
                  {tableRows.map((row) => {
                    prepareRow(row);
                    return (
                      <tr
                        {...row.getRowProps()}
                        key={`row-${row.id}`}
                        className="border-t h-12"
                      >
                        {row.cells.map((cell) => (
                          <td
                            {...cell.getCellProps()}
                            key={`cell-${cell.column.id}`}
                            className="font-medium p-2 text-[14px]"
                          >
                            {cell.render("Cell")}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {showPagination && filteredData?.length != 0 && (
        <div className="flex justify-center sm:justify-between gap-2 sm:gap-5 flex-wrap sm:flex-nowrap items-center">
          {/* Entries per page */}
          <div className="mt-4 flex justify-end">
            <label>
              {t("show")}{" "}
              <select
                value={pageSize}
                onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                className="rounded p-2 bg-gray focus:outline-none cursor-pointer"
              >
                {pageSizeOptions.map((size) => (
                  <option key={`pagesize-${size}`} value={size}>
                    {size}
                  </option>
                ))}
              </select>{" "}
              {t("entries")}
            </label>
          </div>
          {/* Pagination Controls */}
          <div className="flex justify-end items-center mt-4 gap-3">
            {/* Previous Page Button */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 0}
              className={`next-prev bg-gray rounded-md h-6 w-6 md:h-10 md:w-10 flex justify-center items-center ${currentPage === 0 ? "" : "cursor-pointer hover:bg-primary"}`}
            >
              <Image
                className="invert grayscale hover:filter-none cursor-pointer"
                src="/images/prev.svg"
                alt="back-arrow"
                width={9}
                height={5}
              />
            </button>
            {/* Numeric Pagination Buttons */}
            <div className="flex gap-3">
              {totalPages > 5 ? (
                <>
                  {/* First Page */}
                  <button
                    onClick={() => handlePageChange(0)}
                    className={`rounded-md h-6 w-6 md:h-10 md:w-10 flex justify-center items-center cursor-pointer hover:bg-primary hover:text-white font-medium ${currentPage === 0 ? "bg-primary text-white" : "bg-gray text-gray-700"}`}
                  >
                    1
                  </button>

                  {/* Left Ellipsis */}
                  {currentPage > 2 && <span className="h-6 w-6 md:h-10 md:w-10 flex justify-center items-center">...</span>}

                  {/* Pages around the current page */}
                  {Array.from({ length: 3 })
                    .map((_, i) => currentPage - 1 + i)
                    .filter((p) => p > 0 && p < totalPages - 1)
                    .map((pageNumber) => (
                      <button
                        key={`pagenumber-${pageNumber}`}
                        onClick={() => handlePageChange(pageNumber)}
                        className={`rounded-md h-6 w-6 md:h-10 md:w-10 flex justify-center items-center cursor-pointer hover:bg-primary hover:text-white font-medium ${currentPage === pageNumber ? "bg-primary text-white" : "bg-gray text-gray-700"}`}
                      >
                        {pageNumber + 1}
                      </button>
                    ))}

                  {/* Right Ellipsis */}
                  {currentPage < totalPages - 1 && <span className="h-6 w-6 md:h-10 md:w-10 flex justify-center items-center">...</span>}

                  {/* Last Page */}
                  <button
                    onClick={() => handlePageChange(totalPages - 1)}
                    className={`rounded-md h-6 w-6 md:h-10 md:w-10 flex justify-center items-center cursor-pointer hover:bg-primary hover:text-white font-medium ${currentPage === totalPages - 1 ? "bg-primary text-white" : "bg-gray text-gray-700"}`}
                  >
                    {totalPages}
                  </button>
                </>
              ) : (
                pageNumbers.map((pageNumber) => (
                  <button
                    key={`pagenumber-${pageNumber}`}
                    onClick={() => handlePageChange(pageNumber)}
                    className={`rounded-md h-6 w-6 md:h-10 md:w-10 flex justify-center items-center cursor-pointer hover:bg-primary hover:text-white font-medium ${currentPage === pageNumber ? "bg-primary text-white" : "bg-gray text-gray-700"}`}
                  >
                    {pageNumber + 1}
                  </button>
                ))
              )}
            </div>
            {/* Next Page Button */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              className={`next-prev bg-gray rounded-md h-6 w-6 md:h-10 md:w-10 flex justify-center items-center ${currentPage === totalPages - 1 ? "" : 'cursor-pointer hover:bg-primary'}`}
            >
              <Image
                className="invert grayscale hover:filter-none cursor-pointer"
                src="/images/next.svg"
                alt="back-arrow"
                width={9}
                height={5}
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
