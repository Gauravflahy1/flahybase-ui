"use client";
import TableComponent from "@/utils/Table";
import React, { useEffect, useState } from "react";
import "../user.css";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { patientApiRoutes } from "@/api/apiRoutes";

export default function MyData() {
  const [searchTerm, setSearchTerm] = useState("");
  const [myDataList, setMyDataList] = useState([]);
  const columns = [
    { Header: "Reports", accessor: "fileName" },
    {
      Header: "Date",
      accessor: "createdAt",
      Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: () => (
        <a href="#" className="text-green-600">
          Download Report
        </a>
      ),
    },
  ];

  useEffect(() => {
    fetchMyData();
  }, []);

  const fetchMyData = async () => {
    try {
      const response = await fetchWrapper(`${patientApiRoutes.myData}`);
      const { data, message, meta } = await response;
      setMyDataList(data);
    } catch (e) {
      console.log(e);
    }
  };
  const data = Array(10).fill({
    fileName: "myData.pdf",
    date: "Jun24,2024",
    action: "⋮",
  });

  return (
    <div className="p-8">
      <h1 className="text-lg font-semibold">My Data</h1>
      <div className="flex items-center mt-4 space-x-4">
        <select className="border p-2 rounded">
          <option>Current Week</option>
          {/* Additional filter options */}
        </select>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
        <button className="ml-auto px-4 py-2 bg-green-600 text-white rounded">
          + Add New Report
        </button>
      </div>
      <div className="mt-4">
        <TableComponent columns={columns} data={data} searchTerm={searchTerm} />
      </div>
    </div>
  );
}
