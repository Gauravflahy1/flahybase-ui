"use client";
import { useState } from "react";
import TableComponent from "@/utils/Table";
import Image from "next/image";

// Dummy data for table rows
const data = [
  {
    phone: "+ xx xxxx 88",
    sourceID: "Sun1425",
    name: "John Doe",
    date: "Jun 24, 2024",
  },
  {
    phone: "+ xx xxxx 88",
    sourceID: "Sun1425",
    name: "John Doe",
    date: "Jun 24, 2024",
  },
  {
    phone: "+ xx xxxx 88",
    sourceID: "Sun1425",
    name: "John Doe",
    date: "Jun 24, 2024",
  },
  {
    phone: "+ xx xxxx 88",
    sourceID: "Sun1425",
    name: "John Doe",
    date: "Jun 24, 2024",
  },
];

const columns = [
  { Header: "Phone Number", accessor: "phone" },
  { Header: "Source ID", accessor: "sourceID" },
  { Header: "Name", accessor: "name" },
  { Header: "Date", accessor: "date" },
  {
    Header: "Action",
    accessor: "action",
    Cell: () => (
      <a
        href='#'
        className='text-green-600'>
        Download Report
      </a>
    ),
  },
];

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='p-4 sm:p-6 md:p-8 max-w-7xl mx-auto'>
        {/* Counters Section */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8'>
          <div className='p-4 bg-purple-100 rounded-lg text-center'>
            <p className='text-4xl font-bold text-purple-700'>7,265</p>
            <p className='text-gray-600'>Orders Added Today</p>
          </div>
          <div className='p-4 bg-yellow-100 rounded-lg text-center'>
            <p className='text-4xl font-bold text-yellow-700'>7,671</p>
            <p className='text-gray-600'>Flahy Recovery Reports</p>
          </div>
          <div className='p-4 bg-green-100 rounded-lg text-center'>
            <p className='text-4xl font-bold text-green-700'>256</p>
            <p className='text-gray-600'>Patients</p>
          </div>
          <div className='p-4 bg-yellow-200 rounded-lg text-center'>
            <p className='text-4xl font-bold text-yellow-800'>----</p>
            <p className='text-gray-600'>Placeholder</p>
          </div>
        </div>

        {/* Latest Ready Reports Section */}
        <div className='mb-8 p-4 bg-white rounded-lg shadow-lg'>
          <div className='flex items-center justify-between mb-4'>
            <h2 className='text-xl font-semibold'>Latest Ready Reports</h2>
            <input
              type='text'
              placeholder='Search'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500'
            />
          </div>
          <TableComponent
            columns={columns}
            data={data}
            searchTerm={searchTerm}
          />
        </div>

        {/* Pending Reports Section */}
        <div className='p-4 bg-white rounded-lg shadow-lg'>
          <div className='flex items-center justify-between mb-4'>
            <h2 className='text-xl font-semibold'>Pending Reports</h2>
            <input
              type='text'
              placeholder='Search'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500'
            />
          </div>
          <TableComponent
            columns={columns}
            data={data}
            searchTerm={searchTerm}
          />
        </div>
      </div>
    </div>
  );
}
