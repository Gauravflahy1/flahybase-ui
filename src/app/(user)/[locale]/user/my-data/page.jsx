"use client";
import TableComponent from "@/utils/Table";
import React, { useState } from "react";

export default function MyData() {
  const [searchTerm, setSearchTerm] = useState("");
  const columns = [
    { Header: "Reports", accessor: "report" },
    { Header: "Date", accessor: "date" },
    { Header: "Action", accessor: "action" },
  ];
  const data = Array(10).fill({
    report: "ReportID.pdf",
    date: "Jun24,2024",
    action: "⋮",
  });

  return (
    <div className='p-8'>
      <h1 className='text-lg font-semibold'>My Data</h1>
      <div className='flex items-center mt-4 space-x-4'>
        <select className='border p-2 rounded'>
          <option>Current Week</option>
          {/* Additional filter options */}
        </select>
        <input
          type='text'
          placeholder='Search'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='border p-2 rounded w-1/3'
        />
        <button className='ml-auto px-4 py-2 bg-green-600 text-white rounded'>
          + Add New Report
        </button>
      </div>
      <div className='mt-4'>
        <TableComponent
          columns={columns}
          data={data}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
}
