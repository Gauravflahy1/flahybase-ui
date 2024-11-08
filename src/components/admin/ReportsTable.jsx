"use client";
import { useState } from "react";
import TableComponent from "@/utils/Table";
import {
  reportsDurationDropdown,
  reportsNoToShowDropdown,
} from "@/utils/constants";

export default function ReportsTable({ columns, data }) {
  const [rowCount, setRowCount] = useState(reportsNoToShowDropdown[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [duration, setDuration] = useState(reportsDurationDropdown[0]);
  const [pageIndex, setPageIndex] = useState(0);

  const handlePageChange = (newPage) => {
    setPageIndex(newPage);
  };

  return (
    <div className='p-4 bg-white shadow-md rounded'>
      <div className='flex items-center justify-between mb-4'>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className='border rounded p-2'>
          {reportsDurationDropdown.map((duration) => (
            <option
              key={`ReportsDuration-${duration}`}
              value={duration}>
              {duration}
            </option>
          ))}
        </select>
        <input
          type='text'
          placeholder='Search...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='border rounded p-2'
        />
        <select
          value={rowCount}
          onChange={(e) => setRowCount(Number(e.target.value))}
          className='border rounded p-2'>
          {reportsNoToShowDropdown.map((show) => (
            <option
              key={`ReportsNoToShow-${show}`}
              value={show}>
              {show}
            </option>
          ))}
        </select>
      </div>

      <TableComponent
        columns={columns}
        data={data}
        rowCount={rowCount}
        searchTerm={searchTerm}
        onPageChange={handlePageChange}
        pageIndex={pageIndex}
      />
    </div>
  );
}
