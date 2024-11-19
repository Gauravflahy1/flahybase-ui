"use client";

import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table"; // Update with the correct path
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import fetchWrapper from "@/api/fetchWrapper";

export default function PatientsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Current Week");
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState([]);
  const [popupVisible, setPopupVisible] = useState(null); // Popup visibility state

  useEffect(() => {
    setIsClient(true);
    fetchPartners()
  }, []);
  const fetchPartners = async () => {
    try {
      const response = await fetchWrapper(
        `/api/admin/all-partner?page=1&limit=1000`
      );
      const data = await response.json();
      setData(data?.data?.data)
    } catch (error) {
      console.error("Error during POST request:", error); // Handle any errors
    }
  };

  const columns = [
    { Header: "Partners", accessor: "first_name" },
    { Header: "Patients", accessor: "patients" },
    { Header: "Phone No.", accessor: "contact" },
    { Header: "Email", accessor: "email" },
    { Header: "Location", accessor: "location" },
    {
      Header: "Action",
      accessor: "action",
      Cell: ({ row }) => (
        <div className='relative'>
          <button
            onClick={() =>
              setPopupVisible((prev) => (prev === row.index ? null : row.index))
            }
            className='text-gray-500'>
            ⋮
          </button>
          {popupVisible === row.index && (
            <div className='absolute right-0 mt-2 w-32 bg-white border shadow rounded'>
              <button className='block w-full px-4 py-2 text-left hover:bg-gray-100'>
                Download
              </button>
              <button className='block w-full px-4 py-2 text-left hover:bg-gray-100'>
                Share
              </button>
              <button className='block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100'>
                Delete
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  // Sample data for the table
  // const rawData = Array(30)
  //   .fill(null)
  //   .map((_, index) => ({
  //     name: `Patient ${index + 1}`,
  //     patients: index + 1,
  //     phoneNo: `123-456-789${index}`,
  //     email: `k${index +1}@example.com`,
  //     location: "mohali",
  //   }));

  // Filtered data based on search term
  const filteredData = (data ?? []).filter((item) =>
    item?.email?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  return (
    <div className='p-6'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-xl font-bold'>All Commercial Partners</h1>
        <div className='w-[150px]'>
          <PrimaryButton>+ Add New Partner</PrimaryButton>
        </div>
      </div>

      <div className='bg-white rounded shadow-md p-4'>
      {isClient && (
        <div className='flex gap-3 items-center bg-white p-4 shadow-md rounded mb-4'>
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className='border rounded px-3 py-2'>
            <option value='Current Week'>Current Week</option>
            <option value='Previous Week'>Previous Week</option>
            <option value='Current Month'>Current Month</option>
          </select>
          <input
            type='text'
            placeholder='Search phone No...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='border rounded px-3 py-2'
          />
        </div>
      )}
        <TableComponent
          columns={columns}
          data={data && filteredData}
          searchTerm={searchTerm}
          pageSize={10}
          showPagination={true}
        />
      </div>
    </div>
  );
}
