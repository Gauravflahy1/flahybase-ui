"use client";
import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";

const patientsColumns = [
  {
    Header: "Phone Number", accessor: "patient.contact",
    Cell: ({ value }) => value || "--",
  },
  {
    Header: "Name", accessor: "patient.first_name",
    Cell: ({ value }) => value || "--",
  },
  {
    Header: "Customer/Flahy ID", accessor: "patient.flahybase_id",
    Cell: ({ value }) => value || "--",
  },
  {
    Header: "Date", accessor: "patient.created_at",
    Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
  },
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
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await fetchWrapper(
        `/api/lab/all-patient`
      );
      const data = await response.json();
      setData(data?.data?.data)
    } catch (error) {
      console.error("Error during fetchPatients:", error); // Handle any errors
    }
  };
  // Filtered data based on search term
  const filteredData = data && (data ?? []).filter((item) =>
    item?.first_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  return (
    <div className='min-h-screen bg-lightGray p-4'>
      {/* Header Section */}
      <div className='p-4 flex items-center justify-between bg-white rounded-lg shadow-lg mb-[13px] h-24'>
        <h1 className='text-2xl font-semibold text-lightBlack'>Patients</h1>
      </div>

      {/* Table Section */}
      <div className='p-4 bg-white rounded-lg shadow-lg'>
        <div className='flex justify-end items-center mb-4'>
          <div className='relative w-full max-w-xs'>
            <input
              type='text'
              placeholder='Search phone no./flahy id'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='rounded-lg pl-10 pr-4 py-2 w-full bg-[#F7F9FB] focus:outline-none focus:ring-2 focus:ring-green-500'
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
        <TableComponent
          columns={patientsColumns}
          data={data ?? []}
          searchTerm={searchTerm}
          pageSize={10} // Customize page size as needed
          showPagination={true}
        />
      </div>
    </div >
  );
}
