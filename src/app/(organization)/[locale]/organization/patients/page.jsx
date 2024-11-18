"use client";
import { useState } from "react";
import TableComponent from "@/utils/Table";

const patientData = [
  {
    phone: "+ xx xxxx 88",
    name: "John Doe",
    customerID: "FRun1425",
    date: "Jun 24, 2024",
  },
  {
    phone: "+ xx xxxx 88",
    name: "John Doe",
    customerID: "FRun1425",
    date: "Jun 24, 2024",
  },
  {
    phone: "+ xx xxxx 88",
    name: "John Doe",
    customerID: "FRun1425",
    date: "Jun 24, 2024",
  },
  {
    phone: "+ xx xxxx 88",
    name: "John Doe",
    customerID: "FRun1425",
    date: "Jun 24, 2024",
  },
  // Add more rows as needed
];

const columns = [
  { Header: "Phone Number", accessor: "phone" },
  { Header: "Name", accessor: "name" },
  { Header: "Customer/Flahy ID", accessor: "customerID" },
  { Header: "Date", accessor: "date" },
  {
    Header: "Action",
    accessor: "action",
    Cell: () => (
      <a
        href='#'
        className='text-green-600'>
        + Create Order
      </a>
    ),
  },
];

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className='min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section */}
        <div className='mb-8'>
          <h1 className='text-2xl font-semibold mb-4'>Patients</h1>
          <div className='flex justify-between items-center'>
            <div className='relative w-full max-w-xs'>
              <input
                type='text'
                placeholder='Search phone no./flahy id'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='border rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500'
              />
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='absolute left-3 top-2.5 h-5 w-5 text-gray-400'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M15 15l-3.5-3.5m0 0a5 5 0 111 0 5 5 0 01-1 0zm6.5 7a10 10 0 10-13 0 10 10 0 0013 0z'
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className='p-4 bg-white rounded-lg shadow-lg'>
          <TableComponent
            columns={columns}
            data={patientData}
            searchTerm={searchTerm}
            pageSize={10} // Customize page size as needed
            showPagination={true}
          />
        </div>
      </div>
    </div>
  );
}
