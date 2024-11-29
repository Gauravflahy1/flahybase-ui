"use client";
import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { labPatients } from "@/actions/userLogin/checkLoginType";
import Image from "next/image";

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
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    setLoading(false)
    try {
      const response = await labPatients()
      setData(response?.data?.data)
    } catch (error) {
      console.error("Error during fetchPatients:", error); // Handle any errors
    } finally {
      setLoading(false)
    }
  };
  // Filtered data based on search term
  const filteredData = data && (data ?? []).filter((item) =>
    item?.first_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  return (
    <div className='min-h-[calc(100vh-77px)] bg-lightGray p-4'>
      {/* Header Section */}
      <div className='bg-white flex justify-between items-center mb-4 p-2 sm:p-8 rounded-lg'>
        <h1 className='text-xl font-bold text-black'>Patients</h1>
      </div>

      {/* Table Section */}
      <div className='p-4 bg-white rounded-lg min-h-[calc(100vh-237px)]'>
        <div className='flex justify-end items-center mb-4'>

          <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 max-w-[280px] w-full">
            <Image
              src="/images/search.svg"
              alt="search-icon"
              width={16}
              height={16}
            />
            <input
              type='text'
              placeholder='Search phone no./flahy id'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-black'
            />
          </div>

        </div>
        <TableComponent
          columns={patientsColumns}
          data={data ?? []}
          searchTerm={searchTerm}
          pageSize={10} // Customize page size as needed
          showPagination={true}
          loading={loading}
        />
      </div>
    </div >
  );
}
