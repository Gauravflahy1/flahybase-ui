"use client";

import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table"; // Update with the correct path
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import fetchWrapper from "@/api/fetchWrapper";

export default function PatientsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);

  const [selectedFilter, setSelectedFilter] = useState("Current Week");
  const [isClient, setIsClient] = useState(false);
  const [popupVisible, setPopupVisible] = useState(null); // Popup visibility state
  useEffect(() => {
    setIsClient(true);
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await fetchWrapper(
        `/api/admin/all-patient?page=1&limit=100`
      );
      const data = await response.json();
      setData(data?.data?.data)
    } catch (error) {
      console.error("Error during POST request:", error); // Handle any errors
    }
  };


  const columns = [
    { Header: "Name", accessor: "first_name" },
    { Header: "Joined Date", accessor: "joinedDate" },
    { Header: "Customer/Flahy ID", accessor: "flahybase_id" },
    { Header: "Phone No.", accessor: "phoneNo" },
    { Header: "DOB", accessor: "date_of_birth" },
    { Header: "Gender", accessor: "gender" },
    { Header: "Reports", accessor: "reports" },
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
  const rawData = Array(30)
    .fill(null)
    .map((_, index) => ({
      name: `Patient ${index + 1}`,
      joinedDate: "Jan 1, 2024",
      customerId: `FRun${1425 + index}`,
      phoneNo: `123-456-7890`,
      dob: "01/01/1990",
      gender: index % 2 === 0 ? "Male" : "Female",
      reports: `ReportID_${index + 1}.Pdf`,
    }));

  // Filtered data based on search term
  const filteredData = data && (data ?? []).filter((item) =>
    item?.first_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  return (
    <div className='p-6'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-xl font-bold'>Patients List</h1>
        <div className='w-[150px]'>
          <PrimaryButton>+ Add Patient</PrimaryButton>
        </div>
      </div>

      {isClient && (
        <div className='flex justify-between items-center bg-white p-4 shadow-md rounded mb-4'>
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
            placeholder='Search Patient Name...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='border rounded px-3 py-2'
          />
        </div>
      )}

      <div className='bg-white rounded shadow-md p-4'>
        <TableComponent
          columns={columns}
          data={filteredData}
          searchTerm={searchTerm}
          pageSize={10}
          showPagination={true}
        />
      </div>
    </div>
  );
}
